import React, { useState } from "react";
import {
  Upload,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Copy,
  FileText,
} from "lucide-react";

import { Modal } from "../UI/Modal";
import { useBlockchain } from "../../context/BlockchainContext";

const EMPTY_FORM = {
  employeeId: "",
  name: "",
  department: "Engineering",
  designation: "",
  email: "",
  role: "EMPLOYEE",
  walletAddress: "",
  joiningDate: new Date().toISOString().split("T")[0],
};

export const AddEmployeeModal = ({ isOpen, onClose }) => {
  const { createEmployee } = useBlockchain();

  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState("manual");

  const [formData, setFormData] = useState(EMPTY_FORM);

  const [jsonText, setJsonText] = useState(
    JSON.stringify(EMPTY_FORM, null, 2)
  );

  const [generatedResult, setGeneratedResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  // --------------------------------------------------
  // FORM HANDLERS
  // --------------------------------------------------

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrorMsg("");
  };

  const handleJsonChange = (event) => {
    const value = event.target.value;

    setJsonText(value);
    setErrorMsg("");

    try {
      const parsed = JSON.parse(value);

      setFormData({
        employeeId: parsed.employeeId || "",
        name: parsed.name || "",
        department: parsed.department || "Engineering",
        designation: parsed.designation || "",
        email: parsed.email || "",
        role: parsed.role || "EMPLOYEE",
        walletAddress: parsed.walletAddress || "",
        joiningDate:
          parsed.joiningDate ||
          new Date().toISOString().split("T")[0],
      });
    } catch {
      setErrorMsg("Invalid JSON syntax.");
    }
  };

  // --------------------------------------------------
  // VALIDATION
  // --------------------------------------------------

  const validateForm = () => {
    if (!formData.employeeId.trim()) {
      return "Employee ID is required.";
    }

    if (!formData.name.trim()) {
      return "Employee name is required.";
    }

    if (!formData.email.trim()) {
      return "Employee email is required.";
    }

    if (!formData.walletAddress.trim()) {
      return "Employee MetaMask wallet address is required.";
    }

    const wallet = formData.walletAddress.trim();

    if (!/^0x[0-9a-fA-F]{40}$/.test(wallet)) {
      return "Invalid Ethereum wallet address. Copy the public 0x... address from MetaMask.";
    }

    const normalizedRole = String(formData.role || "")
      .trim()
      .toUpperCase();

    const validRoles = [
      "EMPLOYEE",
      "MANAGER",
      "ADMIN",
      "AUDITOR",
    ];

    if (!validRoles.includes(normalizedRole)) {
      return "Invalid system role.";
    }

    return null;
  };

  // --------------------------------------------------
  // CREATE EMPLOYEE
  // --------------------------------------------------

  const handleStartGeneration = async () => {
    setErrorMsg("");
    setGeneratedResult(null);

    const validationError = validateForm();

    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const payload = {
      employeeId: formData.employeeId.trim(),
      name: formData.name.trim(),
      department: formData.department?.trim() || "",
      designation: formData.designation?.trim() || "",
      email: formData.email.trim(),
      role: String(formData.role || "EMPLOYEE").toUpperCase(),
      walletAddress: formData.walletAddress.trim(),
      joiningDate:
        formData.joiningDate ||
        new Date().toISOString().split("T")[0],
    };

    console.log("Submitting employee:", payload);

    setIsSubmitting(true);
    setStep(2);

    try {
      /*
       * IMPORTANT:
       *
       * createEmployee() calls:
       *
       * Frontend
       *    ↓
       * POST /employees
       *    ↓
       * Backend
       *    ↓
       * Generate DID
       *    ↓
       * IdentityRegistry
       *    ↓
       * Besu
       *    ↓
       * SQLite
       */

      const created = await createEmployee(payload);

      console.log("Employee created successfully:", created);

      setGeneratedResult(created);
      setStep(3);
    } catch (err) {
      console.error("Employee onboarding failed:", err);

      setErrorMsg(
        err?.message ||
          "Error generating DID and writing to blockchain ledger."
      );

      setStep(1);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --------------------------------------------------
  // COPY DID / TRANSACTION
  // --------------------------------------------------

  const copyText = async (value) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // --------------------------------------------------
  // CLOSE / RESET
  // --------------------------------------------------

  const handleResetAndClose = () => {
    setStep(1);
    setActiveTab("manual");
    setFormData(EMPTY_FORM);
    setJsonText(JSON.stringify(EMPTY_FORM, null, 2));
    setGeneratedResult(null);
    setErrorMsg("");
    setIsSubmitting(false);
    setCopied(false);

    onClose();
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      title={
        step === 3
          ? "DID Identity Created Successfully"
          : "Onboard Employee & Generate DID"
      }
      subtitle={
        step === 3
          ? "Employee on-chain credential registered on BEL Ledger"
          : "Add employee metadata and register a decentralized identity"
      }
      maxWidth="max-w-2xl"
    >
      {/* ==================================================
          STEP 1 — INPUT
          ================================================== */}

      {step === 1 && (
        <div className="space-y-5">

          {/* Tabs */}
          <div className="flex border-b border-slate-200">
            <button
              type="button"
              onClick={() => {
                setActiveTab("manual");
                setErrorMsg("");
              }}
              className={`pb-3 px-4 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === "manual"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Manual Form
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("json");
                setErrorMsg("");
              }}
              className={`pb-3 px-4 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 ${
                activeTab === "json"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Upload className="w-4 h-4" />
              Upload / Paste JSON
            </button>
          </div>

          {/* Error */}
          {errorMsg && (
            <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-700">
              <div className="font-semibold mb-1">
                Onboarding failed
              </div>

              <div>{errorMsg}</div>
            </div>
          )}

          {/* ==================================================
              MANUAL FORM
              ================================================== */}

          {activeTab === "manual" && (
            <div className="space-y-4">

              <div className="grid grid-cols-2 gap-4">

                {/* Employee ID */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Employee ID
                  </label>

                  <input
                    type="text"
                    value={formData.employeeId}
                    onChange={(e) =>
                      updateField(
                        "employeeId",
                        e.target.value
                      )
                    }
                    placeholder="e.g. BEL0245"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Full Name */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      updateField(
                        "name",
                        e.target.value
                      )
                    }
                    placeholder="e.g. Ananya Deshpande"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Work Email
                  </label>

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      updateField(
                        "email",
                        e.target.value
                      )
                    }
                    placeholder="employee@bel.co.in"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Department */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Department
                  </label>

                  <select
                    value={formData.department}
                    onChange={(e) =>
                      updateField(
                        "department",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Engineering">
                      Engineering
                    </option>

                    <option value="Cybersecurity">
                      Cybersecurity
                    </option>

                    <option value="Operations">
                      Operations
                    </option>

                    <option value="Audit & Compliance">
                      Audit & Compliance
                    </option>

                    <option value="IT & Security">
                      IT & Security
                    </option>
                  </select>
                </div>

                {/* Designation */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Designation
                  </label>

                  <input
                    type="text"
                    value={formData.designation}
                    onChange={(e) =>
                      updateField(
                        "designation",
                        e.target.value
                      )
                    }
                    placeholder="e.g. Security Analyst"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* System Role */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    System Role
                  </label>

                  <select
                    value={formData.role}
                    onChange={(e) =>
                      updateField(
                        "role",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="EMPLOYEE">
                      EMPLOYEE
                    </option>

                    <option value="MANAGER">
                      MANAGER
                    </option>

                    <option value="ADMIN">
                      ADMIN
                    </option>

                    <option value="AUDITOR">
                      AUDITOR
                    </option>
                  </select>
                </div>

                {/* Wallet Address */}
                <div className="col-span-2">
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Employee MetaMask Wallet Address
                  </label>

                  <input
                    type="text"
                    value={formData.walletAddress}
                    onChange={(e) =>
                      updateField(
                        "walletAddress",
                        e.target.value.trim()
                      )
                    }
                    placeholder="0x..."
                    spellCheck="false"
                    autoComplete="off"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <p className="mt-1.5 text-xs text-slate-500">
                    Enter the employee's public MetaMask address.
                    Never enter a private key or recovery phrase.
                  </p>
                </div>

                {/* Joining Date */}
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Joining Date
                  </label>

                  <input
                    type="date"
                    value={formData.joiningDate}
                    onChange={(e) =>
                      updateField(
                        "joiningDate",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

              </div>

              {/* Blockchain information */}
              <div className="flex gap-3 p-4 rounded-lg bg-indigo-50 border border-indigo-100">
                <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />

                <div className="text-sm text-indigo-900">
                  <div className="font-semibold mb-1">
                    SecureChain Identity Registration
                  </div>

                  <div className="text-indigo-700">
                    The backend will generate the employee DID and
                    register the wallet, DID, and role on the
                    IdentityRegistry smart contract running on
                    Besu.
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 text-slate-700 font-semibold hover:text-slate-900 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleStartGeneration}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-4 h-4" />

                  {isSubmitting
                    ? "Registering..."
                    : "Generate DID & Onboard"}
                </button>
              </div>
            </div>
          )}

          {/* ==================================================
              JSON FORM
              ================================================== */}

          {activeTab === "json" && (
            <div className="space-y-4">

              <div>
                <label className="block font-medium text-slate-700 mb-1.5">
                  Employee JSON
                </label>

                <textarea
                  value={jsonText}
                  onChange={handleJsonChange}
                  rows={16}
                  spellCheck="false"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg font-mono text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder={`{
  "employeeId": "BEL0245",
  "name": "Employee Name",
  "department": "Cybersecurity",
  "designation": "Security Analyst",
  "email": "employee@bel.co.in",
  "role": "EMPLOYEE",
  "walletAddress": "0x..."
}`}
                />
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <FileText className="w-5 h-5 text-slate-500 shrink-0" />

                <div className="text-sm text-slate-600">
                  The JSON must contain an employee ID, name,
                  email, role, and a valid public Ethereum wallet
                  address.
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 text-slate-700 font-semibold hover:text-slate-900 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleStartGeneration}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-4 h-4" />

                  {isSubmitting
                    ? "Registering..."
                    : "Generate DID & Onboard"}
                </button>
              </div>

            </div>
          )}
        </div>
      )}

      {/* ==================================================
          STEP 2 — REGISTERING
          ================================================== */}

      {step === 2 && (
        <div className="py-12 text-center">

          <div className="mx-auto w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-5">
            <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
          </div>

          <h3 className="text-xl font-semibold text-slate-900">
            Registering Employee Identity
          </h3>

          <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
            Generating the decentralized identifier and submitting
            the IdentityRegistry transaction to the SecureChain
            Besu network.
          </p>

          <div className="mt-6 space-y-2 text-xs text-slate-500">
            <div>✓ Employee data validated</div>
            <div>✓ DID generated by backend</div>
            <div>→ Registering identity on Besu...</div>
          </div>

        </div>
      )}

      {/* ==================================================
          STEP 3 — SUCCESS
          ================================================== */}

      {step === 3 && generatedResult && (
        <div className="space-y-5">

          {/* Success header */}
          <div className="text-center py-3">
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9 text-emerald-600" />
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Employee Successfully Onboarded
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              The identity has been registered on the SecureChain
              Besu network.
            </p>
          </div>

          {/* Employee details */}
          <div className="rounded-xl border border-slate-200 overflow-hidden">

            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-slate-800">
              Employee Details
            </div>

            <div className="p-4 grid grid-cols-2 gap-4 text-sm">

              <div>
                <div className="text-xs text-slate-500">
                  Employee ID
                </div>

                <div className="font-semibold text-slate-900 mt-1">
                  {generatedResult.employeeId ||
                    generatedResult.id ||
                    formData.employeeId}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500">
                  Name
                </div>

                <div className="font-semibold text-slate-900 mt-1">
                  {generatedResult.name ||
                    formData.name}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500">
                  Role
                </div>

                <div className="font-semibold text-slate-900 mt-1">
                  {generatedResult.role ||
                    formData.role}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500">
                  Status
                </div>

                <div className="font-semibold text-emerald-600 mt-1">
                  {generatedResult.status || "Active"}
                </div>
              </div>

            </div>
          </div>

          {/* DID */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">

            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-semibold text-indigo-700">
                DECENTRALIZED IDENTIFIER (DID)
              </div>

              <button
                type="button"
                onClick={() =>
                  copyText(generatedResult.did)
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <Copy className="w-3.5 h-3.5" />

                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="mt-2 break-all font-mono text-sm text-indigo-950">
              {generatedResult.did || "DID unavailable"}
            </div>

          </div>

          {/* Wallet */}
          <div className="rounded-xl border border-slate-200 p-4">

            <div className="text-xs font-semibold text-slate-500">
              WALLET ADDRESS
            </div>

            <div className="mt-2 break-all font-mono text-sm text-slate-900">
              {generatedResult.walletAddress ||
                formData.walletAddress}
            </div>

          </div>

          {/* Blockchain transaction */}
          {generatedResult.transactionHash && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">

              <div className="text-xs font-semibold text-emerald-700">
                BESU TRANSACTION
              </div>

              <div className="mt-2 break-all font-mono text-xs text-emerald-950">
                {generatedResult.transactionHash}
              </div>

              {generatedResult.blockNumber && (
                <div className="mt-2 text-xs text-emerald-700">
                  Confirmed in block{" "}
                  <span className="font-semibold">
                    #{generatedResult.blockNumber}
                  </span>
                </div>
              )}

            </div>
          )}

          {/* Close */}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg"
            >
              Done
            </button>
          </div>

        </div>
      )}
    </Modal>
  );
};
