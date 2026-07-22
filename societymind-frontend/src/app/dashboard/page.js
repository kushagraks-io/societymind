"use client";

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Users, 
  DollarSign, 
  MessageSquare, 
  Plus, 
  Check, 
  CreditCard, 
  AlertTriangle, 
  LogOut, 
  User, 
  Shield, 
  Megaphone,
  Clock,
  Briefcase,
  Layers,
  Search,
  Eye,
  X,
  FileText
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const [role, setRole] = useState("admin"); // 'admin' or 'member'

  // Admin states
  const [enquiries, setEnquiries] = useState([]);
  const [notices, setNotices] = useState([
    { id: 1, title: "Annual General Meeting (AGM)", content: "The annual general meeting is scheduled for July 25th at 10:00 AM in the clubhouse. All members are requested to attend.", date: "15/07/2026", author: "MC Secretary" },
    { id: 2, title: "Elevator Maintenance Schedule", content: "Elevator A will be shut down for preventive maintenance on July 19th from 2:00 PM to 5:00 PM.", date: "16/07/2026", author: "Building Admin" }
  ]);
  const [bills, setBills] = useState([
    { id: 101, unit: "101", memberName: "Ramesh Kumar", amount: 4500, month: "July 2026", status: "Paid", date: "01/07/2026" },
    { id: 102, unit: "204", memberName: "Sneha Patel", amount: 5000, month: "July 2026", status: "Unpaid", date: "01/07/2026" },
    { id: 103, unit: "402", memberName: "Amit Sharma (You)", amount: 4500, month: "July 2026", status: "Unpaid", date: "01/07/2026" },
    { id: 104, unit: "503", memberName: "Vikram Malhotra", amount: 6200, month: "July 2026", status: "Paid", date: "01/07/2026" }
  ]);

  // Form inputs
  const [newNoticeTitle, setNewNoticeTitle] = useState("");
  const [newNoticeContent, setNewNoticeContent] = useState("");
  const [newBillUnit, setNewBillUnit] = useState("");
  const [newBillName, setNewBillName] = useState("");
  const [newBillAmount, setNewBillAmount] = useState("");
  const [newBillMonth, setNewBillMonth] = useState("August 2026");

  // Member states
  const [myUnit] = useState("402");
  const [myComplaints, setMyComplaints] = useState([
    { id: 1, type: "Plumbing", desc: "Water leakage from ceiling in kitchen", status: "Pending", date: "14/07/2026" }
  ]);
  const [newComplaintType, setNewComplaintType] = useState("Plumbing");
  const [newComplaintDesc, setNewComplaintDesc] = useState("");

  // Payment states
  const [paymentModalBill, setPaymentModalBill] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Fetch enquiries and notices from backend
  useEffect(() => {
    fetchEnquiries();
    fetchBackendNotices();
    fetchBackendBills();
  }, []);

  const fetchEnquiries = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/enquiries");
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data);
      } else {
        throw new Error();
      }
    } catch (err) {
      console.warn("Backend API not reachable. Loading enquiries from localStorage.");
      const saved = JSON.parse(localStorage.getItem("demo_enquiries") || "[]");
      setEnquiries(saved);
    }
  };

  const fetchBackendNotices = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/notices");
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0) setNotices(data);
      }
    } catch (err) {
      // Keep mock default
    }
  };

  const fetchBackendBills = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/bills");
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0) setBills(data);
      }
    } catch (err) {
      // Keep mock default
    }
  };

  // Admin - Add Notice
  const handleAddNotice = async (e) => {
    e.preventDefault();
    if (!newNoticeTitle || !newNoticeContent) return;

    const noticeData = {
      title: newNoticeTitle,
      content: newNoticeContent,
      author: "Admin Desk",
      date: new Date().toLocaleDateString()
    };

    try {
      const res = await fetch("http://localhost:8080/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(noticeData)
      });
      if (res.ok) {
        const savedNotice = await res.json();
        setNotices([savedNotice, ...notices]);
      } else {
        throw new Error();
      }
    } catch (err) {
      setNotices([{ id: Date.now(), ...noticeData }, ...notices]);
    }

    setNewNoticeTitle("");
    setNewNoticeContent("");
  };

  // Admin - Generate Bill
  const handleGenerateBill = async (e) => {
    e.preventDefault();
    if (!newBillUnit || !newBillName || !newBillAmount) return;

    const billData = {
      unit: newBillUnit,
      memberName: newBillName,
      amount: parseFloat(newBillAmount),
      month: newBillMonth,
      status: "Unpaid",
      date: new Date().toLocaleDateString()
    };

    try {
      const res = await fetch("http://localhost:8080/api/bills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(billData)
      });
      if (res.ok) {
        const savedBill = await res.json();
        setBills([savedBill, ...bills]);
      } else {
        throw new Error();
      }
    } catch (err) {
      setBills([{ id: Date.now(), ...billData }, ...bills]);
    }

    setNewBillUnit("");
    setNewBillName("");
    setNewBillAmount("");
  };

  // Member - File Complaint
  const handleAddComplaint = (e) => {
    e.preventDefault();
    if (!newComplaintDesc) return;

    const newComp = {
      id: Date.now(),
      type: newComplaintType,
      desc: newComplaintDesc,
      status: "Pending",
      date: new Date().toLocaleDateString()
    };

    setMyComplaints([newComp, ...myComplaints]);
    setNewComplaintDesc("");
  };

  // Member - Pay Bill (Process payment)
  const handlePayBill = (bill) => {
    setPaymentModalBill(bill);
    setPaymentSuccess(false);
  };

  const submitPayment = async (e) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvv) return;

    // Call REST endpoint
    try {
      const res = await fetch(`http://localhost:8080/api/bills/${paymentModalBill.id}/pay`, {
        method: "POST"
      });
      if (!res.ok) throw new Error();
    } catch (err) {
      console.warn("REST API payment failed. Processing locally.");
    }

    // Update state locally
    setBills(bills.map(b => b.id === paymentModalBill.id ? { ...b, status: "Paid" } : b));
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentModalBill(null);
      setCardNumber("");
      setCardExpiry("");
      setCardCvv("");
    }, 1500);
  };

  // Calculation utilities
  const totalDues = bills
    .filter(b => b.status === "Unpaid")
    .reduce((sum, b) => sum + b.amount, 0);

  const memberOutstandingBills = bills.filter(b => b.unit === myUnit && b.status === "Unpaid");
  const memberDues = memberOutstandingBills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-slate-900 text-white h-16 flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-lg tracking-tight">SocietyMind Portal</span>
          </div>

          {/* Role switcher toggle */}
          <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => setRole("admin")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                role === "admin" 
                  ? "bg-blue-600 text-white shadow" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Society Admin
            </button>
            <button
              onClick={() => setRole("member")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                role === "member" 
                  ? "bg-blue-600 text-white shadow" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <User className="w-3.5 h-3.5" /> Resident (Unit 402)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-300">Welcome User</p>
            <p className="text-[10px] text-slate-400">Greenfields Cooperative Chsl</p>
          </div>
          <Link href="/" className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 space-y-6">
        {/* ================================================================ */}
        {/* ADMIN WORKFLOWS */}
        {/* ================================================================ */}
        {role === "admin" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                <p className="text-slate-500 text-sm">Real-time statistics, enquiries, billing controls, and member notices.</p>
              </div>
              <button 
                onClick={fetchEnquiries}
                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs px-3 py-1.5 rounded-lg shadow-sm font-semibold transition-colors"
              >
                Refresh Data
              </button>
            </div>

            {/* Quick Stat Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Outstanding Dues</p>
                  <p className="text-2xl font-bold text-rose-600">₹{totalDues.toLocaleString("en-IN")}</p>
                </div>
                <div className="bg-rose-50 p-3 rounded-xl text-rose-600">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Billing Units</p>
                  <p className="text-2xl font-bold text-slate-800">{bills.length}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                  <Building2 className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Submitted Enquiries</p>
                  <p className="text-2xl font-bold text-slate-800">{enquiries.length}</p>
                </div>
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Published Notices</p>
                  <p className="text-2xl font-bold text-slate-800">{notices.length}</p>
                </div>
                <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
                  <Megaphone className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Main Sections Grid */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Left Column: Forms */}
              <div className="lg:col-span-4 space-y-6">
                {/* Generate New Bill Form */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <div className="bg-blue-50 text-blue-600 p-1.5 rounded-lg">
                      <Plus className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Generate Maintenance Bill</h3>
                  </div>

                  <form onSubmit={handleGenerateBill} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Unit Number</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. 302" 
                        value={newBillUnit}
                        onChange={(e) => setNewBillUnit(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Member Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Rakesh Sharma" 
                        value={newBillName}
                        onChange={(e) => setNewBillName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Total Bill Amount (₹)</label>
                      <input 
                        type="number" 
                        required 
                        placeholder="4500" 
                        value={newBillAmount}
                        onChange={(e) => setNewBillAmount(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Bill Month</label>
                      <select 
                        value={newBillMonth}
                        onChange={(e) => setNewBillMonth(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      >
                        <option value="July 2026">July 2026</option>
                        <option value="August 2026">August 2026</option>
                        <option value="September 2026">September 2026</option>
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-2.5 rounded-lg active:scale-98 transition-all"
                    >
                      Generate Bill
                    </button>
                  </form>
                </div>

                {/* Publish Notice Form */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <div className="bg-indigo-50 text-indigo-600 p-1.5 rounded-lg">
                      <Megaphone className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Publish Notice</h3>
                  </div>

                  <form onSubmit={handleAddNotice} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Notice Title</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Water tank cleaning" 
                        value={newNoticeTitle}
                        onChange={(e) => setNewNoticeTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Notice Content</label>
                      <textarea 
                        rows="3"
                        required 
                        placeholder="Details about the notice..." 
                        value={newNoticeContent}
                        onChange={(e) => setNewNoticeContent(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 rounded-lg active:scale-98 transition-all"
                    >
                      Broadcast Notice
                    </button>
                  </form>
                </div>
              </div>

              {/* Right Column: Tables and Lists */}
              <div className="lg:col-span-8 space-y-6">
                {/* Bills Ledger */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-slate-900">Maintenance Billing Ledger</h3>
                    <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {bills.length} Total Bills
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/20">
                          <th className="px-6 py-3">Unit</th>
                          <th className="px-6 py-3">Member Name</th>
                          <th className="px-6 py-3">Billing Month</th>
                          <th className="px-6 py-3 text-right">Amount</th>
                          <th className="px-6 py-3 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {bills.map((bill) => (
                          <tr key={bill.id} className="hover:bg-slate-50/50">
                            <td className="px-6 py-4 font-bold text-slate-900">{bill.unit}</td>
                            <td className="px-6 py-4">{bill.memberName}</td>
                            <td className="px-6 py-4 text-xs font-semibold text-slate-500">{bill.month}</td>
                            <td className="px-6 py-4 text-right font-bold text-slate-900">₹{bill.amount.toLocaleString("en-IN")}</td>
                            <td className="px-6 py-4 text-center">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${
                                bill.status === "Paid" 
                                  ? "bg-emerald-50 text-emerald-700" 
                                  : "bg-rose-50 text-rose-700"
                              }`}>
                                {bill.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Received enquiries (from Landing Page Form) */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <span>Submitted Enquiries</span>
                      {enquiries.length > 0 && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                    </h3>
                    <span className="text-slate-400 text-xs">{enquiries.length} requests</span>
                  </div>

                  {enquiries.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 space-y-2">
                      <Users className="w-8 h-8 mx-auto text-slate-300" />
                      <p className="text-sm">No enquiries submitted yet.</p>
                      <p className="text-xs text-slate-400">Fill the enquiry form on the landing page to test this live database connection.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {enquiries.map((enq, idx) => (
                        <div key={enq.id || idx} className="p-6 hover:bg-slate-50/30 flex justify-between items-start gap-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                {enq.type}
                              </span>
                              <span className="text-slate-400 text-xs">{enq.date || "Just now"}</span>
                            </div>
                            <p className="text-sm font-semibold text-slate-900">{enq.email}</p>
                            <p className="text-xs text-slate-500">{enq.message}</p>
                          </div>
                          <div className="text-right">
                            <a href={`tel:${enq.mobile}`} className="text-xs text-blue-600 font-bold hover:underline">
                              Call: {enq.mobile}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MEMBER WORKFLOWS */}
        {/* ================================================================ */}
        {role === "member" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Resident Portal (Unit 402)</h1>
                <p className="text-slate-500 text-sm">View outstanding invoices, pay online, submit maintenance complaints, and read society announcements.</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm font-semibold">
                <User className="w-4 h-4 text-blue-600" /> Unit 402-A | Amit Sharma
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">My Outstanding Dues</p>
                  <p className={`text-2xl font-bold ${memberDues > 0 ? "text-rose-600" : "text-emerald-600"}`}>
                    {memberDues > 0 ? `₹${memberDues.toLocaleString("en-IN")}` : "No Dues"}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${memberDues > 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}>
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">My Registered Unit</p>
                  <p className="text-2xl font-bold text-slate-800">Unit {myUnit}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                  <Building2 className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Active Complaints</p>
                  <p className="text-2xl font-bold text-slate-800">{myComplaints.filter(c => c.status === "Pending").length}</p>
                </div>
                <div className="bg-amber-50 p-3 rounded-xl text-amber-600">
                  <AlertTriangle className="w-6 h-6" />
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              {/* Left Column: Bills and Payments */}
              <div className="lg:col-span-8 space-y-6">
                {/* Bills */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-slate-900">My Maintenance Statements</h3>
                    <span className="text-slate-400 text-xs">Unit {myUnit}</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {bills.filter(b => b.unit === myUnit).map((bill) => (
                      <div key={bill.id} className="p-6 flex items-center justify-between hover:bg-slate-50/20">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{bill.month}</span>
                            <span className="text-slate-400 text-xs">Issued on {bill.date}</span>
                          </div>
                          <p className="text-xs text-slate-500">Water, Parking, and Maintenance charges included.</p>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-bold text-slate-900 text-base">₹{bill.amount.toLocaleString("en-IN")}</p>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                              bill.status === "Paid" 
                                ? "bg-emerald-50 text-emerald-700" 
                                : "bg-rose-50 text-rose-700"
                            }`}>
                              {bill.status}
                            </span>
                          </div>

                          {bill.status === "Unpaid" && (
                            <button
                              onClick={() => handlePayBill(bill)}
                              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
                            >
                              <CreditCard className="w-3.5 h-3.5" /> Pay Now
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Complaint board */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-slate-900">Lodge or Track Complaints</h3>
                    <span className="text-slate-400 text-xs">{myComplaints.length} Total</span>
                  </div>

                  <div className="p-6 grid md:grid-cols-12 gap-6">
                    {/* Complaint Form */}
                    <div className="md:col-span-5 border-r border-slate-100 pr-0 md:pr-6 space-y-4">
                      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide">File a Complaint</h4>
                      <form onSubmit={handleAddComplaint} className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Issue Category</label>
                          <select 
                            value={newComplaintType}
                            onChange={(e) => setNewComplaintType(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                          >
                            <option value="Plumbing">Plumbing / Leakage</option>
                            <option value="Electrical">Electrical Issues</option>
                            <option value="Elevator">Elevator Dispute</option>
                            <option value="Parking">Parking Slot Issue</option>
                            <option value="Security">Security Concern</option>
                            <option value="Others">Others</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Detailed Description</label>
                          <textarea 
                            rows="3"
                            required 
                            placeholder="State your problem..." 
                            value={newComplaintDesc}
                            onChange={(e) => setNewComplaintDesc(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                          />
                        </div>

                        <button 
                          type="submit" 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-2 rounded-lg active:scale-98 transition-all"
                        >
                          Submit Ticket
                        </button>
                      </form>
                    </div>

                    {/* Complaint list */}
                    <div className="md:col-span-7 space-y-4">
                      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide">Submitted Tickets</h4>
                      {myComplaints.length === 0 ? (
                        <p className="text-xs text-slate-400 text-center py-8">No tickets logged.</p>
                      ) : (
                        <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                          {myComplaints.map((comp) => (
                            <div key={comp.id} className="border border-slate-200 p-4 rounded-xl flex justify-between items-start gap-4">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-xs text-slate-900">{comp.type}</span>
                                  <span className="text-[10px] text-slate-400">{comp.date}</span>
                                </div>
                                <p className="text-xs text-slate-600">{comp.desc}</p>
                              </div>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                comp.status === "Resolved" 
                                  ? "bg-emerald-50 text-emerald-700" 
                                  : "bg-amber-50 text-amber-700"
                              }`}>
                                {comp.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Notices */}
              <div className="lg:col-span-4 space-y-6">
                {/* Announcements */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-blue-600" />
                      <h3 className="font-bold text-base text-slate-900">Notices Board</h3>
                    </div>
                  </div>

                  <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                    {notices.map((note) => (
                      <div key={note.id} className="border-l-4 border-blue-600 pl-4 py-1 space-y-1">
                        <p className="text-slate-400 text-[10px] font-bold">{note.date} | {note.author}</p>
                        <h4 className="font-bold text-sm text-slate-900">{note.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Payment Modal */}
      {paymentModalBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md p-6 relative overflow-hidden animate-fade-in-up">
            <button 
              onClick={() => setPaymentModalBill(null)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">Payment Successful</h3>
                <p className="text-sm text-slate-500">₹{paymentModalBill.amount.toLocaleString("en-IN")} received for {paymentModalBill.month}.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Payment Portal</h3>
                  <p className="text-xs text-slate-500">Pay your housing society maintenance bills instantly.</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide font-bold">Billing Month</p>
                    <p className="font-bold text-slate-800 text-sm">{paymentModalBill.month}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 uppercase tracking-wide font-bold">Payable Amount</p>
                    <p className="font-bold text-slate-900 text-lg">₹{paymentModalBill.amount.toLocaleString("en-IN")}</p>
                  </div>
                </div>

                <form onSubmit={submitPayment} className="space-y-3.5">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Card Number</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="4111 2222 3333 4444" 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Expiry Date</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="MM/YY" 
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">CVV / CVN</label>
                      <input 
                        type="password" 
                        required 
                        placeholder="***" 
                        maxLength="3"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    Confirm & Pay ₹{paymentModalBill.amount.toLocaleString("en-IN")}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
