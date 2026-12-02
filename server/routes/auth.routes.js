import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { hashPassword, verifyPassword } from "../lib/password.js";
import {
  clearSessionCookie,
  getSessionUser,
  setSessionCookie,
} from "../lib/auth.js";

const router = Router();

function getRoleRedirect(role) {
  if (role === "ADMIN") return "/admin";
  if (role === "SUPERVISOR") return "/supervisor";
  return "/dashboard";
}

router.get("/me", async (req, res) => {
  try {
    const user = await getSessionUser(req);
    return res.json({ user: user || null });
  } catch (err) {
    console.error("/api/auth/me error:", err);
    return res.status(500).json({ user: null });
  }
});

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    const normalizedEmail = (email || "").trim().toLowerCase();
    const trimmedName = (name || "").trim();

    if (!trimmedName || trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter your full name (at least 2 characters).",
      });
    }

    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    const hashedPassword = hashPassword(password);

    if (existingUser && existingUser.password) {
      const matchesExisting = verifyPassword(password, existingUser.password);
      if (matchesExisting) {
        setSessionCookie(res, existingUser);
        return res.json({
          success: true,
          message: "Account verified! Redirecting to dashboard...",
          redirectUrl: getRoleRedirect(existingUser.role),
          user: {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
          },
        });
      }

      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists. Please sign in instead.",
      });
    }

    let user;
    if (existingUser && !existingUser.password) {
      user = await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          name: existingUser.name || trimmedName,
          password: hashedPassword,
          emailVerified: new Date(),
        },
      });
    } else {
      user = await prisma.user.create({
        data: {
          name: trimmedName,
          email: normalizedEmail,
          password: hashedPassword,
          role: "STUDENT",
          institution: "Institute of Engineering & Technology",
          emailVerified: new Date(),
        },
      });
    }

    setSessionCookie(res, user);

    return res.json({
      success: true,
      message: "Account created successfully! Redirecting to dashboard...",
      redirectUrl: "/dashboard",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating your account.",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password, expectedRole } = req.body || {};
    const normalizedEmail = (email || "").trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter both your email and password.",
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message:
          "No account found with this email. Please check your email or create an account.",
      });
    }

    if (expectedRole && user.role !== expectedRole) {
      const roleName = user.role.charAt(0) + user.role.slice(1).toLowerCase();
      return res.status(403).json({
        success: false,
        message: `This account is registered as a ${roleName}. Please select '${roleName}' from the dropdown.`,
      });
    }

    if (!user.password) {
      return res.status(401).json({
        success: false,
        message:
          "No password set for this account yet. Click 'Forgot password?' or sign in with Google.",
      });
    }

    const isPasswordValid = verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password. Please try again.",
      });
    }

    setSessionCookie(res, user);

    return res.json({
      success: true,
      message: "Welcome back! Redirecting...",
      redirectUrl: getRoleRedirect(user.role),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to sign in right now. Please try again.",
    });
  }
});

router.post("/logout", (_req, res) => {
  clearSessionCookie(res);
  return res.json({ success: true, message: "Signed out successfully." });
});

router.post("/forgot-password", async (req, res) => {
  try {
    const normalizedEmail = (req.body?.email || "").trim().toLowerCase();

    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email address.",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await prisma.verificationToken.deleteMany({
      where: { identifier: normalizedEmail },
    });

    await prisma.verificationToken.create({
      data: {
        identifier: normalizedEmail,
        token: otp,
        expires: expiresAt,
      },
    });

    let emailSent = false;
    if (process.env.AUTH_RESEND_KEY) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.AUTH_RESEND_KEY}`,
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || "InternFlow <onboarding@resend.dev>",
            to: [normalizedEmail],
            subject: "Your InternFlow Password Reset Code",
            html: `
              <div style="font-family: Arial, sans-serif; padding: 24px; background-color: #FAF8F5; color: #0F172A;">
                <h2 style="color: #3B7A57;">InternFlow Password Reset</h2>
                <p>Hello ${user.name || "Student"},</p>
                <p>You requested to reset your password. Use the 6-digit OTP code below:</p>
                <div style="font-size: 28px; font-weight: bold; letter-spacing: 4px; padding: 12px 24px; background: #E2E8F0; display: inline-block; border-radius: 8px; margin: 16px 0;">
                  ${otp}
                </div>
                <p>This code expires in 15 minutes.</p>
                <p style="color: #64748B; font-size: 12px;">If you did not request this, please ignore this email.</p>
              </div>
            `,
          }),
        });
        if (resendRes.ok) emailSent = true;
      } catch (err) {
        console.warn("Resend email note:", err);
      }
    }

    return res.json({
      success: true,
      message: emailSent
        ? `OTP sent to ${normalizedEmail}. Please check your inbox.`
        : "OTP generated successfully! Check your email.",
      devOtp: process.env.NODE_ENV !== "production" ? otp : undefined,
    });
  } catch (error) {
    console.error("forgot-password error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send reset code. Please try again.",
    });
  }
});

router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body || {};
    const normalizedEmail = (email || "").trim().toLowerCase();
    const trimmedOtp = (otp || "").trim();

    if (!normalizedEmail || !trimmedOtp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields (Email, OTP, and New Password).",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters long.",
      });
    }

    const record = await prisma.verificationToken.findFirst({
      where: {
        identifier: normalizedEmail,
        token: trimmedOtp,
        expires: { gt: new Date() },
      },
    });

    if (!record) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP code. Please request a new one.",
      });
    }

    const hashedPassword = hashPassword(newPassword);

    await prisma.user.update({
      where: { email: normalizedEmail },
      data: { password: hashedPassword },
    });

    await prisma.verificationToken.deleteMany({
      where: { identifier: normalizedEmail },
    });

    return res.json({
      success: true,
      message: "Password reset successful! You can now sign in.",
    });
  } catch (error) {
    console.error("reset-password error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to reset password. Please try again.",
    });
  }
});

// Google OAuth2 flow (only active when AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are set)
router.get("/google", (req, res) => {
  const clientId = process.env.AUTH_GOOGLE_ID;
  const clientSecret = process.env.AUTH_GOOGLE_SECRET;

  if (!clientId || !clientSecret) {
    return res.redirect("/login?error=google_not_configured");
  }

  const origin = `${req.protocol}://${req.get("host")}`;
  const redirectUri = `${origin}/api/auth/google/callback`;

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "select_account",
  });

  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

router.get("/google/callback", async (req, res) => {
  try {
    const code = req.query.code;
    const clientId = process.env.AUTH_GOOGLE_ID;
    const clientSecret = process.env.AUTH_GOOGLE_SECRET;

    if (!code || !clientId || !clientSecret) {
      return res.redirect("/login?error=google_auth_failed");
    }

    const origin = `${req.protocol}://${req.get("host")}`;
    const redirectUri = `${origin}/api/auth/google/callback`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: String(code),
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return res.redirect("/login?error=google_token_failed");
    }

    const userInfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await userInfoRes.json();

    if (!profile?.email) {
      return res.redirect("/login?error=google_no_email");
    }

    const normalizedEmail = profile.email.trim().toLowerCase();
    let user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: profile.name || "Student",
          email: normalizedEmail,
          image: profile.picture || null,
          role: "STUDENT",
          emailVerified: new Date(),
        },
      });
    }

    setSessionCookie(res, user);
    return res.redirect(getRoleRedirect(user.role));
  } catch (err) {
    console.error("Google OAuth callback error:", err);
    return res.redirect("/login?error=google_auth_failed");
  }
});

export default router;
