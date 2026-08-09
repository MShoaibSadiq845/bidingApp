"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { useLoginMutation, useRegisterMutation } from "@/store/services/apiSlice";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/store/slices/authSlice";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

// ─── Validation schemas ────────────────────────────────────────────────────────
const loginSchema = yup.object({
  email: yup.string().email("Enter a valid email").required("Email is required"),
  password: yup.string().min(6, "Min 6 characters").required("Password is required"),
});

const registerSchema = yup.object({
  fullName: yup.string().min(2, "Min 2 characters").required("Full name is required"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  mobileNumber: yup.string().optional(),
  country: yup.string().optional(),
  username: yup.string().min(3, "Min 3 characters").required("Username is required"),
  password: yup.string().min(6, "Min 6 characters").required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  terms: yup.boolean().oneOf([true], "You must agree to the Terms & Conditions"),
  recaptcha: yup.boolean().oneOf([true], "Please verify you are not a robot"),
});

type LoginData = yup.InferType<typeof loginSchema>;
type RegisterData = yup.InferType<typeof registerSchema>;

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  const [login, { isLoading: loginLoading }] = useLoginMutation();
  const [registerApi, { isLoading: registerLoading }] = useRegisterMutation();

  // Login form
  const loginForm = useForm<LoginData>({ resolver: yupResolver(loginSchema) });

  // Register form
  const registerForm = useForm<RegisterData>({ resolver: yupResolver(registerSchema) });

  const switchTab = (t: "login" | "register") => {
    setShowPw(false);
    setShowConfirmPw(false);
    loginForm.reset();
    registerForm.reset();
    router.push(t === "login" ? "/login" : "/register");
  };

  // ── Login ────────────────────────────────────────────────────────────────────
  const onLogin = async (data: LoginData) => {
    const tid = toast.loading("Signing you in…");
    try {
      const res = await login(data).unwrap();
      dispatch(setCredentials({ user: res.user, token: res.token }));
      toast.success("Welcome back! 🎉", { id: tid });
      router.push("/");
    } catch (err: any) {
      toast.error(err?.data?.message || "Login failed. Check your credentials.", { id: tid });
    }
  };

  // ── Register ─────────────────────────────────────────────────────────────────
  const onRegister = async (data: RegisterData) => {
    const tid = toast.loading("Creating your account…");
    try {
      const res = await registerApi({
        fullName: data.fullName,
        email: data.email,
        mobileNumber: data.mobileNumber || "",
        country: data.country || "US",
        username: data.username,
        password: data.password,
      }).unwrap();
      // Only show success, do not automatically log in
      toast.success("Account created! Please log in.", { id: tid });
      switchTab("login");
    } catch (err: any) {
      toast.error(err?.data?.message || "Registration failed. Please try again.", { id: tid });
    }
  };

  const isLoading = loginLoading || registerLoading;

  return (
    <>
      <style>{`
        /* ─── Page layout ──────────────────────────── */
        .auth-wrap {
          width: 100%;
          background: #f7f9fc;
          padding: 48px 1rem 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* ─── Toggle pill ──────────────────────────── */
        .auth-tabs {
          display: inline-flex;
          border-radius: 30px;
          overflow: hidden;
          border: 2px solid #2E3D83;
          margin-bottom: 36px;
          background: #fff;
        }
        .auth-tab-btn {
          padding: 10px 44px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          background: transparent;
          color: #2E3D83;
          transition: all 0.2s ease;
          font-family: 'Lato', sans-serif;
          letter-spacing: 0.3px;
        }
        .auth-tab-btn.active {
          background: #2E3D83;
          color: #fff;
        }
        .auth-tab-btn:not(.active):hover {
          background: #eef2ff;
        }

        /* ─── Card ─────────────────────────────────── */
        .auth-card {
          width: 100%;
          max-width: 760px;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
          padding: 36px 44px 40px;
        }
        @media (max-width: 640px) {
          .auth-card { padding: 28px 20px; }
          .auth-tab-btn { padding: 10px 28px; }
        }

        /* ─── Card title ───────────────────────────── */
        .auth-card-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #2E3D83;
          text-align: center;
          margin-bottom: 4px;
          font-family: 'Lato', sans-serif;
        }
        .auth-card-sub {
          text-align: center;
          font-size: 0.82rem;
          color: #666;
          margin-bottom: 28px;
        }
        .auth-card-sub a {
          color: #2E3D83;
          font-weight: 700;
          text-decoration: underline;
        }

        /* ─── Section label ────────────────────────── */
        .auth-section-label {
          font-size: 0.88rem;
          font-weight: 800;
          color: #2E3D83;
          margin-bottom: 12px;
          padding-bottom: 6px;
          border-bottom: 2px solid #D9E6FC;
          font-family: 'Lato', sans-serif;
        }

        /* ─── Form grid ────────────────────────────── */
        .auth-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }
        .auth-grid-1 {
          margin-bottom: 16px;
        }
        @media (max-width: 560px) {
          .auth-grid-2 { grid-template-columns: 1fr; }
        }

        /* ─── Label + input ────────────────────────── */
        .auth-field-label {
          display: block;
          font-size: 0.78rem;
          font-weight: 700;
          color: #444;
          margin-bottom: 5px;
        }
        .auth-field-label span { color: #e53e3e; margin-left: 2px; }
        .auth-field-input {
          width: 100%;
          border: 1.5px solid #d1d5db;
          border-radius: 6px;
          padding: 10px 14px;
          font-size: 0.88rem;
          color: #1a202c;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          background: #fff;
          box-sizing: border-box;
        }
        .auth-field-input:focus {
          border-color: #2E3D83;
          box-shadow: 0 0 0 3px rgba(46,61,131,0.1);
        }
        .auth-field-input.error {
          border-color: #e53e3e;
          box-shadow: 0 0 0 3px rgba(229,62,62,0.1);
        }
        .auth-field-error {
          font-size: 0.75rem;
          color: #e53e3e;
          margin-top: 4px;
        }
        .auth-pw-wrap {
          position: relative;
        }
        .auth-pw-wrap .auth-field-input {
          padding-right: 42px;
        }
        .auth-pw-eye {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          padding: 0;
          display: flex;
        }
        .auth-pw-eye:hover { color: #2E3D83; }

        /* ─── Username row ─────────────────────────── */
        .auth-username-row {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          margin-bottom: 16px;
        }
        .auth-username-row > div:first-child { flex: 1; }
        .auth-check-btn {
          background: #fff;
          border: 1.5px solid #2E3D83;
          color: #2E3D83;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 10px 14px;
          border-radius: 6px;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
          flex-shrink: 0;
          height: 40px;
        }
        .auth-check-btn:hover {
          background: #2E3D83;
          color: #fff;
        }

        /* ─── Checkbox row ─────────────────────────── */
        .auth-checkbox-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 22px;
          font-size: 0.82rem;
          color: #555;
        }
        .auth-checkbox-row input[type="checkbox"] {
          width: 16px;
          height: 16px;
          accent-color: #2E3D83;
          cursor: pointer;
          flex-shrink: 0;
        }
        .auth-checkbox-row a { color: #2E3D83; font-weight: 700; }

        /* ─── Remember + forgot row ────────────────── */
        .auth-remember-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          font-size: 0.82rem;
          color: #555;
        }
        .auth-remember-row .left {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .auth-remember-row input { accent-color: #2E3D83; cursor: pointer; }
        .auth-forgot { color: #2E3D83; font-weight: 600; text-decoration: underline; font-size: 0.8rem; }

        /* ─── Submit button ────────────────────────── */
        .auth-submit-btn {
          width: 100%;
          background: #2E3D83;
          color: #fff;
          font-size: 0.95rem;
          font-weight: 800;
          padding: 13px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          font-family: 'Lato', sans-serif;
          letter-spacing: 0.3px;
          margin-bottom: 20px;
        }
        .auth-submit-btn:hover:not(:disabled) {
          background: #1e2d6b;
          transform: translateY(-1px);
        }
        .auth-submit-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        /* ─── Or divider ───────────────────────────── */
        .auth-or {
          text-align: center;
          font-size: 0.82rem;
          color: #888;
          margin-bottom: 16px;
          position: relative;
        }
        .auth-or::before, .auth-or::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 38%;
          height: 1px;
          background: #e5e7eb;
        }
        .auth-or::before { left: 0; }
        .auth-or::after { right: 0; }

        /* ─── Social icons ─────────────────────────── */
        .auth-social {
          display: flex;
          justify-content: center;
          gap: 16px;
        }
        .auth-social-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1.5px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          background: #fff;
          transition: all 0.2s;
          font-size: 1rem;
          font-weight: 800;
        }
        .auth-social-btn:hover {
          border-color: #2E3D83;
          background: #f0f4ff;
        }
        .auth-social-btn.google { color: #ea4335; }
        .auth-social-btn.facebook { color: #1877f2; }
        .auth-social-btn.twitter { color: #1da1f2; }

        /* ─── Captcha placeholder ──────────────────── */
        .auth-captcha {
          border: 1.5px solid #d1d5db;
          border-radius: 6px;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          background: #f9fafb;
          margin-bottom: 16px;
        }
        .auth-captcha input { accent-color: #2E3D83; width: 18px; height: 18px; cursor: pointer; }
        .auth-captcha-label { font-size: 0.85rem; color: #444; font-weight: 500; }
        .auth-captcha-logo { margin-left: auto; font-size: 0.7rem; color: #2E3D83; font-weight: 800; }
      `}</style>

      <div className="auth-wrap">
        {/* Toggle Tabs */}
        <div className="auth-tabs" role="tablist">
          <button
            role="tab"
            id="tab-register"
            className={`auth-tab-btn ${mode === "register" ? "active" : ""}`}
            onClick={() => switchTab("register")}
          >
            Register
          </button>
          <button
            role="tab"
            id="tab-login"
            className={`auth-tab-btn ${mode === "login" ? "active" : ""}`}
            onClick={() => switchTab("login")}
          >
            Login
          </button>
        </div>

        {/* ══ LOGIN FORM ══════════════════════════════════════════════════════════ */}
        {mode === "login" && (
          <div className="auth-card">
            <h2 className="auth-card-title">Log In</h2>
            <p className="auth-card-sub">
              Have account?{" "}
              <button
                type="button"
                onClick={() => switchTab("register")}
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                <a>Register Here</a>
              </button>
            </p>

            <form onSubmit={loginForm.handleSubmit(onLogin)} noValidate>
              {/* Email */}
              <div className="auth-grid-1">
                <label className="auth-field-label">
                  Enter Your Email<span>*</span>
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  className={`auth-field-input ${loginForm.formState.errors.email ? "error" : ""}`}
                  {...loginForm.register("email")}
                />
                {loginForm.formState.errors.email && (
                  <p className="auth-field-error">{loginForm.formState.errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="auth-grid-1">
                <label className="auth-field-label">
                  Password<span>*</span>
                </label>
                <div className="auth-pw-wrap">
                  <input
                    id="login-password"
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    className={`auth-field-input ${loginForm.formState.errors.password ? "error" : ""}`}
                    {...loginForm.register("password")}
                  />
                  <button
                    type="button"
                    className="auth-pw-eye"
                    onClick={() => setShowPw((v) => !v)}
                    tabIndex={-1}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p className="auth-field-error">{loginForm.formState.errors.password.message}</p>
                )}
              </div>

              {/* Remember + Forgot */}
              <div className="auth-remember-row">
                <label className="left" style={{ cursor: "pointer" }}>
                  <input type="checkbox" id="remember-me" />
                  <span>Rememebeme</span>
                </label>
                <a href="#" className="auth-forgot">Forgot Password</a>
              </div>

              <button
                id="login-submit-btn"
                type="submit"
                disabled={isLoading}
                className="auth-submit-btn"
              >
                {loginLoading ? "Signing in…" : "Log In"}
              </button>

              <div className="auth-or">Or Register With</div>
              <div className="auth-social">
                <button type="button" className="auth-social-btn google" title="Google">G</button>
                <button type="button" className="auth-social-btn facebook" title="Facebook">f</button>
                <button type="button" className="auth-social-btn twitter" title="Twitter">𝕏</button>
              </div>
            </form>
          </div>
        )}

        {/* ══ REGISTER FORM ═══════════════════════════════════════════════════════ */}
        {mode === "register" && (
          <div className="auth-card">
            <h2 className="auth-card-title">Register</h2>
            <p className="auth-card-sub">
              Do you Already have an account?{" "}
              <button
                type="button"
                onClick={() => switchTab("login")}
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                <a>Login Here</a>
              </button>
            </p>

            <form onSubmit={registerForm.handleSubmit(onRegister)} noValidate>
              {/* ── Personal Information ─────────────────── */}
              <p className="auth-section-label">Personal Information</p>

              {/* Full Name */}
              <div className="auth-grid-1">
                <label className="auth-field-label">
                  Enter Your Full Name<span>*</span>
                </label>
                <input
                  id="reg-fullName"
                  type="text"
                  placeholder="John Doe"
                  className={`auth-field-input ${registerForm.formState.errors.fullName ? "error" : ""}`}
                  {...registerForm.register("fullName")}
                />
                {registerForm.formState.errors.fullName && (
                  <p className="auth-field-error">{registerForm.formState.errors.fullName.message}</p>
                )}
              </div>

              {/* Email + Phone */}
              <div className="auth-grid-2">
                <div>
                  <label className="auth-field-label">
                    Enter Your Email<span>*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    placeholder="you@example.com"
                    className={`auth-field-input ${registerForm.formState.errors.email ? "error" : ""}`}
                    {...registerForm.register("email")}
                  />
                  {registerForm.formState.errors.email && (
                    <p className="auth-field-error">{registerForm.formState.errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="auth-field-label">Enter Mobile Number</label>
                  <input
                    id="reg-mobileNumber"
                    type="tel"
                    placeholder="+1 555-0199"
                    className="auth-field-input"
                    {...registerForm.register("mobileNumber")}
                  />
                </div>
              </div>

              {/* Country */}
              <div className="auth-grid-1">
                <label className="auth-field-label">Country</label>
                <select className="auth-field-input" defaultValue="US" {...registerForm.register("country")}>
                  <option value="US">United States 🇺🇸</option>
                  <option value="IN">India 🇮🇳</option>
                  <option value="GB">United Kingdom 🇬🇧</option>
                  <option value="CA">Canada 🇨🇦</option>
                  <option value="AU">Australia 🇦🇺</option>
                  <option value="AE">UAE 🇦🇪</option>
                  <option value="PK">Pakistan 🇵🇰</option>
                </select>
              </div>

              {/* ── Account Information ──────────────────── */}
              <p className="auth-section-label" style={{ marginTop: "8px" }}>Account Information</p>

              {/* Username + Check */}
              <div className="auth-username-row">
                <div>
                  <label className="auth-field-label">
                    Username<span>*</span>
                  </label>
                  <input
                    id="reg-username"
                    type="text"
                    placeholder="Choose a username"
                    className={`auth-field-input ${registerForm.formState.errors.username ? "error" : ""}`}
                    {...registerForm.register("username")}
                  />
                  {registerForm.formState.errors.username && (
                    <p className="auth-field-error">{registerForm.formState.errors.username.message}</p>
                  )}
                </div>
                <button type="button" className="auth-check-btn">
                  Check Availability
                </button>
              </div>

              {/* Password + Confirm */}
              <div className="auth-grid-2">
                <div>
                  <label className="auth-field-label">
                    Password<span>*</span>
                  </label>
                  <div className="auth-pw-wrap">
                    <input
                      id="reg-password"
                      type={showPw ? "text" : "password"}
                      placeholder="••••••••"
                      className={`auth-field-input ${registerForm.formState.errors.password ? "error" : ""}`}
                      {...registerForm.register("password")}
                    />
                    <button
                      type="button"
                      className="auth-pw-eye"
                      onClick={() => setShowPw((v) => !v)}
                      tabIndex={-1}
                    >
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {registerForm.formState.errors.password && (
                    <p className="auth-field-error">{registerForm.formState.errors.password.message}</p>
                  )}
                </div>
                <div>
                  <label className="auth-field-label">
                    Confirm Password<span>*</span>
                  </label>
                  <div className="auth-pw-wrap">
                    <input
                      id="reg-confirm-password"
                      type={showConfirmPw ? "text" : "password"}
                      placeholder="••••••••"
                      className={`auth-field-input ${registerForm.formState.errors.confirmPassword ? "error" : ""}`}
                      {...registerForm.register("confirmPassword")}
                    />
                    <button
                      type="button"
                      className="auth-pw-eye"
                      onClick={() => setShowConfirmPw((v) => !v)}
                      tabIndex={-1}
                    >
                      {showConfirmPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="auth-field-error">{registerForm.formState.errors.confirmPassword.message}</p>
                  )}
                </div>
              </div>

              {/* reCAPTCHA placeholder */}
              <div className="auth-captcha-wrap">
                <div className="auth-captcha">
                  <input type="checkbox" id="not-robot" {...registerForm.register("recaptcha")} />
                  <label htmlFor="not-robot" className="auth-captcha-label" style={{ cursor: "pointer" }}>
                    I'm not a robot
                  </label>
                  <div className="auth-captcha-logo">reCAPTCHA<br /><span style={{ fontSize: "0.6rem", color: "#666", fontWeight: 400 }}>Privacy - Terms</span></div>
                </div>
                {registerForm.formState.errors.recaptcha && (
                  <p className="auth-field-error" style={{ marginTop: "-8px", marginBottom: "16px" }}>
                    {registerForm.formState.errors.recaptcha.message}
                  </p>
                )}
              </div>

              {/* Terms */}
              <div className="auth-checkbox-row">
                <input
                  type="checkbox"
                  id="terms"
                  {...registerForm.register("terms")}
                />
                <label htmlFor="terms" style={{ cursor: "pointer" }}>
                  I agree to the{" "}
                  <a href="#" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
                </label>
              </div>
              {registerForm.formState.errors.terms && (
                <p className="auth-field-error" style={{ marginTop: "-12px", marginBottom: "12px" }}>
                  {registerForm.formState.errors.terms.message}
                </p>
              )}

              <button
                id="register-submit-btn"
                type="submit"
                disabled={isLoading}
                className="auth-submit-btn"
              >
                {registerLoading ? "Creating Account…" : "Create Account"}
              </button>

              <div className="auth-or">Or Login With</div>
              <div className="auth-social">
                <button type="button" className="auth-social-btn google" title="Google">G</button>
                <button type="button" className="auth-social-btn facebook" title="Facebook">f</button>
                <button type="button" className="auth-social-btn twitter" title="Twitter">𝕏</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
