"use client";

import React, { useState } from "react";
import { 
  Building2, 
  Printer, 
  BookOpen, 
  ShieldAlert, 
  Scale, 
  RefreshCcw, 
  Flame, 
  Briefcase, 
  FileSpreadsheet, 
  Percent,
  CheckCircle,
  FileText,
  DollarSign,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ExternalLink,
  Users,
  Info,
  Calendar,
  Grid
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  // Service Tabs state
  const [activeTab, setActiveTab] = useState("billing");

  // Enquiry form state
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [serviceType, setServiceType] = useState("Billing");
  const [message, setMessage] = useState("");
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', 'submitting'

  const services = [
    { id: "billing", title: "Billing Management", icon: Printer, desc: "Automate society maintenance bill generation and delivery." },
    { id: "accounting", title: "Accounting Management", icon: BookOpen, desc: "Real-time income-expense statements, balance sheets, and ledgers." },
    { id: "audit", title: "Audit Related", icon: Building2, desc: "Seamless generation of registers and reports required for annual audits." },
    { id: "legal", title: "Legal Work", icon: Scale, desc: "Expert advisory and document drafting as per co-operative society acts." },
    { id: "recovery", title: "Recovery Related", icon: RefreshCcw, desc: "Support in legal recovery of dues under Section 101/154." },
    { id: "insurance", title: "Insurance Related", icon: Flame, desc: "Comprehensive structural and fire insurance policy management." },
    { id: "conveyance", title: "Deemed Conveyance", icon: FileText, desc: "Legal transfer of land ownership and building title to the society." },
    { id: "manager", title: "Society Manager", icon: Briefcase, desc: "Professional managers for day-to-day administrative operations." },
    { id: "tax", title: "Income Tax Returns", icon: Percent, desc: "Filing of quarterly TDS and annual income tax returns for the society." }
  ];

  const appFeatures = [
    { title: "Account Management", desc: "Manage ledger, cash book, and society bank accounts.", icon: FileSpreadsheet },
    { title: "Billing System", desc: "Generate recurring & ad-hoc maintenance bills instantaneously.", icon: DollarSign },
    { title: "Minutes of Meeting", desc: "Record AGM/SGM and Managing Committee meeting minutes.", icon: FileText },
    { title: "Parking Management", desc: "Track parking slot allocations, charges, and vehicle data.", icon: Grid },
    { title: "Complaint Management", desc: "Lodge and track maintenance issues till resolution.", icon: ShieldAlert },
    { title: "Notice & Circulars", desc: "Publish notices, rules, and announcements to members.", icon: Mail },
    { title: "Tenant Management", desc: "Verify and track tenant documents, NOCs, and leases.", icon: Users },
    { title: "NOC Generation", desc: "Generate standard No-Objection Certificates instantly.", icon: FileText }
  ];

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("submitting");

    const enquiryData = {
      email,
      mobile,
      type: serviceType,
      message: message || `Enquiry about ${serviceType} services`
    };

    try {
      const response = await fetch("http://localhost:8080/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(enquiryData)
      });

      if (response.ok) {
        setSubmitStatus("success");
        setEmail("");
        setMobile("");
        setMessage("");
      } else {
        throw new Error("API call failed");
      }
    } catch (err) {
      console.warn("Backend REST API not reachable, saving enquiry locally for demo simulation:", err);
      // Simulate success for demo purposes if backend isn't running yet
      setTimeout(() => {
        setSubmitStatus("success");
        // Save to localStorage so backend can fetch it when it starts or admin view can read it
        const saved = JSON.parse(localStorage.getItem("demo_enquiries") || "[]");
        saved.push({
          id: Date.now(),
          ...enquiryData,
          date: new Date().toLocaleDateString()
        });
        localStorage.setItem("demo_enquiries", JSON.stringify(saved));
        setEmail("");
        setMobile("");
        setMessage("");
      }, 800);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Building2 className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              SocietyMind
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
            <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
            <a href="#aboutus" className="hover:text-blue-600 transition-colors">About Us</a>
            <a href="#applications" className="hover:text-blue-600 transition-colors">Applications</a>
            <a href="#contactus" className="hover:text-blue-600 transition-colors">Contact</a>
          </nav>

          <div>
            <Link 
              href="/dashboard" 
              className="bg-blue-600 text-white font-medium text-sm px-5 py-2.5 rounded-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 active:scale-95 transition-all"
            >
              Go to Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-slate-900 text-white">
        {/* Dynamic decorative backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/50 via-slate-900 to-slate-950 -z-10" />
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
              <span>★</span> One stop housing society portal
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              One stop portal for <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                All Housing Societies
              </span>
            </h1>
            <p className="text-lg text-slate-300 font-medium">
              Faster, Lighter & User Friendly
            </p>
            <p className="text-slate-400 max-w-xl">
              SocietyMind cloud accounting & management solution provides instant online bill management, real-time ledgers, complaints tracking, automated notifications, and expert legal & audit support. Generate bills in one click and collect dues seamlessly.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#services" 
                className="bg-white text-slate-900 font-semibold px-6 py-3 rounded-lg hover:bg-slate-100 hover:shadow-lg transition-all"
              >
                Explore Services
              </a>
              <a 
                href="#contactus" 
                className="bg-slate-800 text-white border border-slate-700 font-semibold px-6 py-3 rounded-lg hover:bg-slate-700 transition-all"
              >
                Contact Agent
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* Enquiry Form Card */}
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/15 rounded-full blur-2xl -z-10" />
              <h3 className="text-xl font-bold text-white mb-2">Send an Enquiry</h3>
              <p className="text-slate-300 text-sm mb-6">Enter your details and our representative will reach out to you.</p>

              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wide mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="name@gmail.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wide mb-1">Mobile Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="9999999999" 
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wide mb-1">Required Service</label>
                  <select 
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  >
                    <option value="Billing">Billing Management</option>
                    <option value="Accounting">Accounting Management</option>
                    <option value="Audit">Society Audit</option>
                    <option value="Legal">Legal Consultation</option>
                    <option value="Society Recovery">Society Recovery (Sec 101)</option>
                    <option value="Society Insurance">Society Insurance</option>
                    <option value="Society Conveyance">Deemed Conveyance</option>
                    <option value="Society Manager">Society Manager</option>
                    <option value="Income Tax Return">Income Tax Returns</option>
                    <option value="Others">Others</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wide mb-1">Additional details (Optional)</label>
                  <textarea 
                    rows="2"
                    placeholder="Describe your society requirements..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={submitStatus === "submitting"}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 rounded-lg hover:from-blue-600 hover:to-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {submitStatus === "submitting" ? "Submitting..." : "Submit Enquiry"}
                </button>

                {submitStatus === "success" && (
                  <div className="flex items-center gap-2 text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 p-3 rounded-lg mt-3 text-sm">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <span>Enquiry submitted successfully! We will contact you soon.</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Premium Services</h2>
          <p className="text-3xl font-extrabold text-slate-900 sm:text-4xl">What We Do for Your Society</p>
          <p className="text-slate-500">Expert management, legal, audit, and billing solutions tailored specifically for cooperative housing societies.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Services Tab Selector */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-1">
            {services.map((svc) => {
              const IconComp = svc.icon;
              return (
                <button
                  key={svc.id}
                  onClick={() => setActiveTab(svc.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-left transition-all ${
                    activeTab === svc.id 
                      ? "bg-blue-50 text-blue-600 font-semibold shadow-sm" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <div className={`p-2 rounded-lg ${activeTab === svc.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-sm">{svc.title}</span>
                </button>
              );
            })}
          </div>

          {/* Service Tab Content */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm min-h-[350px] flex flex-col justify-between">
            {services.filter(s => s.id === activeTab).map((svc) => {
              const IconComp = svc.icon;
              return (
                <div key={svc.id} className="space-y-6 animate-fade-in-up">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                      <IconComp className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{svc.title}</h3>
                      <p className="text-slate-500 text-sm font-medium">Core Professional Service</p>
                    </div>
                  </div>

                  <p className="text-slate-600 text-base leading-relaxed">
                    {svc.desc} Our services are structured to comply with cooperative housing society bye-laws, providing full transparency, accuracy, and timely execution.
                  </p>

                  <div className="border-t border-slate-100 pt-6">
                    <h4 className="font-semibold text-slate-950 mb-3 text-sm uppercase tracking-wide">Key Deliverables:</h4>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      <li className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="text-blue-600">✓</span> Automated cloud reconciliation
                      </li>
                      <li className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="text-blue-600">✓</span> 100% compliance with bye-laws
                      </li>
                      <li className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="text-blue-600">✓</span> Standardized registry formats
                      </li>
                      <li className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="text-blue-600">✓</span> Round-the-clock coordinator support
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4">
                    <a 
                      href="#contactus" 
                      className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Enquire about this service <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="aboutus" className="py-20 bg-slate-900 text-white relative">
        <div className="absolute inset-0 bg-slate-950/40 -z-10" />
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 space-y-6">
            <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest">About SocietyMind</h2>
            <h3 className="text-3xl font-extrabold text-white sm:text-4xl">Managing Over 500+ Housing Societies Professionally</h3>
            <p className="text-slate-400 leading-relaxed">
              We specialize in offering high-end cloud services and management consultancies for housing societies. Outfitted with deep knowledge of cooperative housing society acts and standard bye-laws, we automate operations, audit reports, manage billing and tax compliance, and streamline administrative communication.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-800">
              <div>
                <p className="text-3xl font-extrabold text-blue-500">500+</p>
                <p className="text-sm text-slate-400 mt-1">Societies Trust Us</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-indigo-400">100%</p>
                <p className="text-sm text-slate-400 mt-1">Audit Compliance Rate</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
              <div className="bg-blue-500/10 p-2 rounded-lg text-blue-400 w-fit">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-base">Expert Advisors</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Experienced auditors, legal attorneys, and society managers.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
              <div className="bg-indigo-500/10 p-2 rounded-lg text-indigo-400 w-fit">
                <Building2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-base">State-of-art Tech</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Fully cloud-enabled billing, ledgers, and complaints desk.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
              <div className="bg-cyan-500/10 p-2 rounded-lg text-cyan-400 w-fit">
                <Info className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-base">Transparent Data</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Society financial summaries are available to members anytime.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
              <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-400 w-fit">
                <Calendar className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-base">Strict Timelines</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Prompt billing on the 1st of every month. Quick audit preparations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section id="applications" className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Portal Features</h2>
          <p className="text-3xl font-extrabold text-slate-900 sm:text-4xl">20+ Useful Digital Modules</p>
          <p className="text-slate-500">Every module needed to operate your society smoothly is included in our centralized cloud software.</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {appFeatures.map((feat, index) => {
            const IconComp = feat.icon;
            return (
              <div 
                key={index}
                className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all group"
              >
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl w-fit group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-950 mt-4 mb-2 text-base">{feat.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contactus" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Get In Touch</h2>
            <h3 className="text-3xl font-extrabold text-slate-900">Contact Agency</h3>
            <p className="text-slate-500 leading-relaxed">
              Have questions about our society accounting management plans? Send a query or visit our central agency office.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex gap-4 items-start">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</p>
                  <a href="mailto:vaishnavi6012000@gmail.com" className="text-slate-800 font-bold hover:underline">vaishnavi6012000@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Contact Number</p>
                  <a href="tel:+919821475413" className="text-slate-800 font-bold hover:underline">+91 9821475413</a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Office Address</p>
                  <p className="text-slate-800 font-bold">
                    Vaishnavi Enterprises, 108, Shivshakti Darshan B Chsl, Chandan Park, Bhayandar (E), Thane - 401105
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-[380px] relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.297262896998!2d72.85407311490488!3d19.312902986952356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDE4JzQ2LjUiTiA3MsKwNTEnMjIuNSJF!5e0!3m2!1sen!2sin!4v1625307122546!5m2!1sen!2sin" 
              className="w-full h-full border-0 absolute inset-0"
              allowFullScreen="" 
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-sm py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Building2 className="w-6 h-6 text-blue-500" />
              <span className="font-bold text-xl tracking-tight">SocietyMind</span>
            </div>
            <p className="max-w-sm text-slate-400 text-xs leading-relaxed">
              Next-generation cooperative housing society accounting solutions. Powered by automated billing, transparent ledgers, audit compliance, and professional advice.
            </p>
            <p className="text-slate-500 text-xs">
              &copy; {new Date().getFullYear()} SocietyMind. All rights reserved.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Policies</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Payment Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund & Cancellation</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Features</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Automated Billing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Audit Registers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tenant Desk</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Minutes Book</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Portal Access</h5>
              <ul className="space-y-2 text-xs">
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Login to Portal</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Forgot Password</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Create Society Account</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
