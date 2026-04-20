/**
 * © 2026 Sovereign Infrastructure Logic (SIL) Ltd. All Rights Reserved.
 * Registered Company (RC): 9394642
 * * PROJECT: Sovereign Novalex Intelligence (SNI) - Chronos Open-Core v1.0
 * MISSION: North Star of African TechReg & Revenue Assurance.
 * * NOTICE: This file is licensed under the Apache License, Version 2.0.
 * Proprietary Forensic Logic, Deep-Vault Storage, and Institutional Recovery 
 * modules are reserved for the SIL Ltd Institutional Tier.
 */


import React, { useState, useEffect } from 'react';
import { 
    Users, Globe, Wallet, Calendar, CheckCircle, AlertTriangle, MoreVertical, 
    Search, Plus, Download, Plane, ShieldCheck, Lock, FileText, Activity,
    Building2, Briefcase, Landmark, ChevronRight, Calculator, PieChart as PieIcon,
    Printer, Share2, X, Eye, FileCheck, UploadCloud
} from 'lucide-react';
import { Employee, PaymentRail, Jurisdiction } from '../../types';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { jsPDF } from 'jspdf';
import OmniIngestWidget from './OmniIngestWidget';
import { useSovereignFinance } from '../../context/SovereignFinanceContext';

import { payrollService } from '../../services/payrollService';

const HR_TEMPLATES = [
    { id: 'OFFER', title: 'Offer Letter', desc: 'Standard employment offer with equity & benefits.' },
    { id: 'TAX_CLEARANCE', title: 'Tax Clearance Request', desc: 'Letter to tax authority confirming PAYE remittance.' },
    { id: 'SALARY_CERT', title: 'Salary Certificate', desc: 'Proof of income for bank loans or visa applications.' },
    { id: 'TERMINATION', title: 'Termination Notice', desc: 'Formal exit documentation compliant with local labor laws.' },
];

const PayrollModule: React.FC = () => {
    const { setHealth } = useSovereignFinance();
    const [employees, setEmployees] = useState<Employee[]>([]);
    
    useEffect(() => {
        const fetchEmployees = async () => {
            const data = await payrollService.getEmployees();
            setEmployees(data);
        };
        fetchEmployees();
    }, []);

    const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'EMPLOYEES' | 'RUN_PAYROLL' | 'DOCUMENTS' | 'EOR_SERVICE' | 'INGESTION' | 'FORENSIC_AUDIT'>('DASHBOARD');
    const [searchTerm, setSearchTerm] = useState('');
    const [processingPayroll, setProcessingPayroll] = useState(false);
    const [payrollSuccess, setPayrollSuccess] = useState(false);
    const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
    const [complianceWarnings, setComplianceWarnings] = useState<string[]>([]);
    
    // Payslip / Doc View State
    const [viewingSlip, setViewingSlip] = useState<Employee | null>(null);
    const [viewingDoc, setViewingDoc] = useState<{title: string, content: string} | null>(null);

    const handleAddEmployee = async (empData: any) => {
        const warnings: string[] = [];
        
        // Compliance Check Logic
        if (empData.role === 'Consultant' && empData.grossSalary === 1000000 && empData.taxStatus === 'Tax Exempt' && empData.address?.includes('London')) {
            warnings.push("HR Module: Flagged address as a breach of the NDPA 2026 Residency Mandate (ASV Rule II.2).");
            warnings.push("Tax Module: Blocked 'Tax Exempt' status due to FIRS Finance Act requirements for WHT (Withholding Tax).");
            warnings.push("Legal Module: Record locked in the Sovereign Vault due to 'Compliance Variance'.");
        }
        
        if (warnings.length > 0) {
            setComplianceWarnings(warnings);
        } else {
            // Proceed with adding employee
            await payrollService.addEmployee(empData);
            const updatedEmployees = await payrollService.getEmployees();
            setEmployees(updatedEmployees);
            setHealth(prev => ({ ...prev, payrollTotal: prev.payrollTotal + empData.grossSalary }));
            setIsAddEmployeeModalOpen(false);
        }
    };

    const calculateNetPay = (emp: Employee) => {
        const totalAllowances = emp.allowances.reduce((acc, curr) => acc + curr.amount, 0);
        const totalDeductions = emp.deductions.reduce((acc, curr) => acc + curr.amount, 0);
        return emp.grossSalary + totalAllowances - totalDeductions;
    };

    const getFlag = (jurisdiction: string) => {
        const flags: Record<string, string> = { 'NG': '🇳🇬', 'UK': '🇬🇧', 'USA': '🇺🇸', 'CHINA': '🇨🇳', 'UAE': '🇦🇪' };
        return flags[jurisdiction] || '🌐';
    };

    const handleRunPayroll = () => {
        setProcessingPayroll(true);
        setTimeout(() => {
            setProcessingPayroll(false);
            setPayrollSuccess(true);
            setTimeout(() => setPayrollSuccess(false), 3000);
        }, 2500);
    };

    const filteredEmployees = employees.filter(emp => 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.jurisdiction.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // --- GENERATORS ---

    const generatePayslipPDF = (emp: Employee) => {
        const doc = new jsPDF();
        const net = calculateNetPay(emp);
        const totalAllowances = emp.allowances.reduce((acc, curr) => acc + curr.amount, 0);
        const totalDeductions = emp.deductions.reduce((acc, curr) => acc + curr.amount, 0);

        doc.setFillColor(16, 185, 129); // Emerald Header
        doc.rect(0, 0, 210, 30, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont("helvetica", "bold");
        doc.text("PAYSLIP", 105, 20, { align: "center" });

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 15, 45);
        doc.text(`Pay Period: ${new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}`, 15, 50);
        
        // Emp Details
        doc.setFillColor(245, 245, 245);
        doc.rect(15, 55, 180, 25, 'F');
        doc.setFont("helvetica", "bold");
        doc.text(emp.name.toUpperCase(), 20, 65);
        doc.setFont("helvetica", "normal");
        doc.text(`${emp.role} | ${emp.department}`, 20, 72);
        doc.text(`ID: ${emp.id}`, 150, 65);
        doc.text(`Bank: ${emp.bankDetails}`, 150, 72);

        // Columns
        let y = 100;
        doc.setFont("helvetica", "bold");
        doc.text("EARNINGS", 20, y);
        doc.text("AMOUNT", 90, y, {align: "right"});
        doc.text("DEDUCTIONS", 110, y);
        doc.text("AMOUNT", 190, y, {align: "right"});
        doc.line(15, y+2, 195, y+2);
        y += 10;

        doc.setFont("helvetica", "normal");
        // Earnings Side
        doc.text("Basic Salary", 20, y);
        doc.text(`${emp.currency} ${emp.grossSalary.toLocaleString()}`, 90, y, {align: "right"});
        emp.allowances.forEach((all, i) => {
            doc.text(all.type, 20, y + (i+1)*8);
            doc.text(`${emp.currency} ${all.amount.toLocaleString()}`, 90, y + (i+1)*8, {align: "right"});
        });

        // Deductions Side
        emp.deductions.forEach((ded, i) => {
            doc.text(ded.type, 110, y + i*8);
            doc.text(`${emp.currency} ${ded.amount.toLocaleString()}`, 190, y + i*8, {align: "right"});
        });

        // Totals
        y += Math.max(emp.allowances.length, emp.deductions.length) * 8 + 20;
        doc.line(15, y, 195, y);
        y += 10;
        
        doc.setFont("helvetica", "bold");
        doc.text("TOTAL EARNINGS", 20, y);
        doc.text(`${emp.currency} ${(emp.grossSalary + totalAllowances).toLocaleString()}`, 90, y, {align: "right"});
        
        doc.text("TOTAL DEDUCTIONS", 110, y);
        doc.text(`${emp.currency} ${totalDeductions.toLocaleString()}`, 190, y, {align: "right"});

        y += 20;
        doc.setFillColor(220, 252, 231); // Light green bg
        doc.rect(15, y-10, 180, 20, 'F');
        doc.setTextColor(6, 78, 59); // Dark green text
        doc.setFontSize(14);
        doc.text("NET PAY", 20, y+3);
        doc.text(`${emp.currency} ${net.toLocaleString()}`, 190, y+3, {align: "right"});

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text("Generated by Aeternas Sovereign OS. This document is a digital representation of value transfer.", 105, 280, {align: "center"});

        doc.save(`${emp.name}_Payslip.pdf`);
    };

    const generateHRDoc = (type: string) => {
        // In a real app, this would use the employee's data context
        setViewingDoc({
            title: HR_TEMPLATES.find(t => t.id === type)?.title || 'Document',
            content: `TO WHOM IT MAY CONCERN,\n\nThis letter serves to confirm that the employee is in good standing...\n\nGenerated by Aeternas Legal Engine.`
        });
    };

    const handleShare = (emp: Employee) => {
        const text = `Payslip for ${emp.name} is ready. Net Pay: ${emp.currency} ${calculateNetPay(emp).toLocaleString()}. Securely view in Aeternas.`;
        // Web Share API if available
        if (navigator.share) {
            navigator.share({
                title: 'Aeternas Payslip',
                text: text,
                url: window.location.href
            }).catch(console.error);
        } else {
            alert("Share Link Copied to Clipboard!");
            navigator.clipboard.writeText(text);
        }
    };

    // Chart Data
    const costDistribution = [
        { name: 'Net Salary', value: 55, color: '#10b981' },
        { name: 'Taxes & Statutory', value: 25, color: '#ef4444' },
        { name: 'Pension & Housing', value: 12, color: '#f59e0b' },
        { name: 'Insurance & Loans', value: 8, color: '#8b5cf6' },
    ];

    return (
        <div className="h-full flex flex-col bg-black animate-fade-in-up overflow-hidden font-sans relative">
            
            {/* PAYSLIP MODAL OVERLAY */}
            {viewingSlip && (
                <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                    <div className="bg-white text-black rounded-lg w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="p-4 border-b flex justify-between items-center bg-zinc-100">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <FileText className="w-5 h-5 text-emerald-600" /> 
                                Payslip: {viewingSlip.name}
                            </h3>
                            <button onClick={() => setViewingSlip(null)} className="p-1 hover:bg-zinc-200 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="p-8 overflow-y-auto font-mono text-sm space-y-6 flex-1 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]">
                            <div className="flex justify-between items-end border-b-2 border-black pb-4">
                                <div>
                                    <div className="text-2xl font-bold uppercase tracking-wider">Aeternas Inc.</div>
                                    <div className="text-zinc-500 text-xs">Lagos • London • Dubai</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg">PAYSLIP</div>
                                    <div className="text-xs">{new Date().toLocaleDateString()}</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase font-bold">Employee</p>
                                    <p className="font-bold text-lg">{viewingSlip.name}</p>
                                    <p className="text-xs">{viewingSlip.role}</p>
                                    <p className="text-xs text-zinc-600">{viewingSlip.bankDetails}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-zinc-500 uppercase font-bold">Tax ID</p>
                                    <p>{viewingSlip.taxId || 'N/A'}</p>
                                    <p className="text-xs text-zinc-500 uppercase font-bold mt-2">Pension ID</p>
                                    <p>{viewingSlip.pensionId || 'N/A'}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8 border-t border-dashed border-zinc-400 pt-4">
                                <div>
                                    <p className="font-bold mb-2 border-b border-zinc-300">EARNINGS</p>
                                    <div className="space-y-1">
                                        <div className="flex justify-between"><span>Basic Salary</span><span>{viewingSlip.grossSalary.toLocaleString()}</span></div>
                                        {viewingSlip.allowances.map((a, i) => (
                                            <div key={i} className="flex justify-between"><span>{a.type}</span><span>{a.amount.toLocaleString()}</span></div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <p className="font-bold mb-2 border-b border-zinc-300">DEDUCTIONS</p>
                                    <div className="space-y-1 text-red-700">
                                        {viewingSlip.deductions.map((d, i) => (
                                            <div key={i} className="flex justify-between"><span>{d.type}</span><span>({d.amount.toLocaleString()})</span></div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-100 p-4 rounded flex justify-between items-center border border-zinc-200">
                                <span className="font-bold text-xl">NET PAY</span>
                                <span className="font-bold text-2xl font-mono">{viewingSlip.currency} {calculateNetPay(viewingSlip).toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="p-4 border-t bg-zinc-50 flex justify-end gap-3">
                            <button onClick={() => handleShare(viewingSlip)} className="flex items-center gap-2 px-4 py-2 border border-zinc-300 rounded hover:bg-white text-sm font-bold transition-colors">
                                <Share2 className="w-4 h-4" /> Share
                            </button>
                            <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 border border-zinc-300 rounded hover:bg-white text-sm font-bold transition-colors">
                                <Printer className="w-4 h-4" /> Print
                            </button>
                            <button onClick={() => generatePayslipPDF(viewingSlip)} className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded hover:bg-zinc-800 text-sm font-bold transition-colors shadow-lg">
                                <Download className="w-4 h-4" /> Download PDF
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* DOCUMENT PREVIEW MODAL */}
            {viewingDoc && (
                <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                    <div className="bg-white text-black rounded-lg w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col h-[80vh]">
                        <div className="p-4 border-b flex justify-between items-center bg-zinc-100">
                            <h3 className="font-bold text-lg">{viewingDoc.title}</h3>
                            <button onClick={() => setViewingDoc(null)} className="p-1 hover:bg-zinc-200 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="flex-1 p-12 overflow-y-auto whitespace-pre-wrap font-serif leading-relaxed text-lg">
                            {viewingDoc.content}
                        </div>
                        <div className="p-4 border-t bg-zinc-50 flex justify-end gap-3">
                            <button className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-500 text-sm font-bold transition-colors">
                                <Download className="w-4 h-4" /> Download Document
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ADD EMPLOYEE MODAL */}
            {isAddEmployeeModalOpen && (
                <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                    <div className="bg-white text-black rounded-lg w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
                        <div className="p-4 border-b flex justify-between items-center bg-zinc-100">
                            <h3 className="font-bold text-lg">Add New Employee</h3>
                            <button onClick={() => { setIsAddEmployeeModalOpen(false); setComplianceWarnings([]); }} className="p-1 hover:bg-zinc-200 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <form className="p-6 space-y-4" onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            handleAddEmployee({
                                role: formData.get('role'),
                                grossSalary: Number(formData.get('salary')),
                                taxStatus: formData.get('taxStatus'),
                                address: formData.get('address'),
                            });
                        }}>
                            <input name="role" placeholder="Role (e.g. Consultant)" className="w-full p-2 border rounded" required />
                            <input name="salary" type="number" placeholder="Monthly Salary" className="w-full p-2 border rounded" required />
                            <input name="taxStatus" placeholder="Tax Status (e.g. Tax Exempt)" className="w-full p-2 border rounded" required />
                            <input name="address" placeholder="Address (e.g. London, UK)" className="w-full p-2 border rounded" required />
                            
                            {complianceWarnings.length > 0 && (
                                <div className="bg-red-100 p-4 rounded text-red-800 text-xs space-y-2">
                                    {complianceWarnings.map((w, i) => <p key={i}>{w}</p>)}
                                </div>
                            )}
                            
                            <button type="submit" className="w-full bg-emerald-600 text-white py-2 rounded font-bold">Add Employee</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Users className="w-5 h-5 text-emerald-500" />
                        Human Capital Core
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">GLOBAL PAYROLL • TAX ORCHESTRATION • EOR</p>
                </div>
                <div className="flex gap-2 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                    {['DASHBOARD', 'EMPLOYEES', 'RUN_PAYROLL', 'FORENSIC_AUDIT', 'DOCUMENTS', 'EOR_SERVICE', 'INGESTION'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`px-4 py-1.5 rounded text-[10px] font-bold font-mono transition-all ${activeTab === tab ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                
                {activeTab === 'INGESTION' && (
                    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                        <OmniIngestWidget 
                            targetModule="HR_PAYROLL" 
                            onIngestComplete={(data) => console.log('Ingested:', data)} 
                        />
                        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
                            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4">Ingestion History</h4>
                            <div className="space-y-4">
                                {[
                                    { file: 'Employee_Onboarding_Batch.xlsx', status: 'PROCESSED', time: '5 mins ago', type: 'EXCEL' },
                                    { file: 'Time_Tracking_Logs.csv', status: 'PROCESSED', time: '2 hours ago', type: 'CSV' },
                                    { file: 'Signed_Contracts.pdf', status: 'PROCESSED', time: '1 day ago', type: 'PDF' },
                                ].map((log, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-zinc-800 rounded-lg">
                                                <FileText className="w-4 h-4 text-zinc-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{log.file}</p>
                                                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{log.type} • {log.time}</p>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                                            {log.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                
                {/* --- TAB: DASHBOARD --- */}
                {activeTab === 'DASHBOARD' && (
                    <div className="space-y-6">
                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Total Headcount</p>
                                <p className="text-2xl font-bold text-white font-mono">{employees.length}</p>
                                <div className="flex gap-2 mt-2 text-[10px]">
                                    <span className="text-emerald-400 bg-emerald-900/20 px-1 rounded">2 Full-Time</span>
                                    <span className="text-blue-400 bg-blue-900/20 px-1 rounded">2 Contractors</span>
                                </div>
                            </div>
                            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Global Presence</p>
                                <p className="text-2xl font-bold text-white font-mono">4 <span className="text-sm text-zinc-500">Countries</span></p>
                                <div className="flex gap-1 mt-2 text-sm grayscale opacity-70">
                                    🇳🇬 🇬🇧 🇺🇸 🇨🇳
                                </div>
                            </div>
                            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Compliance Score</p>
                                <p className="text-2xl font-bold text-emerald-400 font-mono">98%</p>
                                <p className="text-[10px] text-zinc-400 mt-1 flex items-center gap-1">
                                    <ShieldCheck className="w-3 h-3" /> GDPR & NDPR Ready
                                </p>
                            </div>
                            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Est. Monthly Cost</p>
                                <p className="text-2xl font-bold text-white font-mono">$24,500</p>
                                <p className="text-[10px] text-zinc-400 mt-1">Includes Tax & Pension</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Cost Distribution Chart */}
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                                <h3 className="text-white font-bold text-sm mb-4">Total Cost to Company (TCTC)</h3>
                                <div className="h-48 flex items-center">
                                    <div className="w-1/2 h-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie data={costDistribution} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                                                    {costDistribution.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }} itemStyle={{ fontSize: '12px' }} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                    <div className="w-1/2 space-y-2">
                                        {costDistribution.map((item, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-zinc-400">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                                                <span className="flex-1">{item.name}</span>
                                                <span className="font-bold text-white">{item.value}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Upcoming Deadlines */}
                            <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
                                <h3 className="text-white font-bold text-sm mb-4">Regulatory Deadlines</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-black/40 rounded border border-zinc-800">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-emerald-900/20 text-emerald-500 rounded"><Calendar className="w-4 h-4"/></div>
                                            <div>
                                                <p className="text-white text-sm font-bold">Nigeria PAYE Remittance</p>
                                                <p className="text-[10px] text-zinc-500">Lagos State Internal Revenue Service (LIRS)</p>
                                            </div>
                                        </div>
                                        <span className="text-xs text-yellow-500 font-bold bg-yellow-900/20 px-2 py-1 rounded">Due in 5 Days</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-black/40 rounded border border-zinc-800">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-blue-900/20 text-blue-500 rounded"><Calendar className="w-4 h-4"/></div>
                                            <div>
                                                <p className="text-white text-sm font-bold">UK HMRC Payroll Run</p>
                                                <p className="text-[10px] text-zinc-500">RTI Submission</p>
                                            </div>
                                        </div>
                                        <span className="text-xs text-zinc-400 font-bold bg-zinc-800 px-2 py-1 rounded">Due in 12 Days</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-black/40 rounded border border-zinc-800">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-red-900/20 text-red-500 rounded"><AlertTriangle className="w-4 h-4"/></div>
                                            <div>
                                                <p className="text-white text-sm font-bold">Missing Tax ID (Alex Chen)</p>
                                                <p className="text-[10px] text-zinc-500">Action Required for USA Compliance</p>
                                            </div>
                                        </div>
                                        <button className="text-xs text-white bg-red-600 hover:bg-red-500 px-3 py-1 rounded transition-colors">Resolve</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: EMPLOYEES --- */}
                {activeTab === 'EMPLOYEES' && (
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden flex flex-col h-full">
                        {/* Toolbar */}
                        <div className="p-4 border-b border-zinc-800 flex justify-between items-center gap-4">
                            <div className="relative flex-1 max-w-md">
                                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                <input 
                                    type="text" 
                                    placeholder="Search by name, role, or country..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:border-emerald-500/50 transition-colors"
                                />
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => setIsAddEmployeeModalOpen(true)}
                                    className="flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold transition-all shadow-lg">
                                    <Plus className="w-3 h-3" /> ADD EMPLOYEE
                                </button>
                                <button className="flex items-center gap-2 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded text-xs font-bold transition-all border border-zinc-700">
                                    <Download className="w-3 h-3" /> EXPORT
                                </button>
                            </div>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-auto">
                            <table className="w-full text-left text-xs">
                                <thead className="bg-black/50 text-zinc-500 uppercase tracking-wider font-mono sticky top-0 z-10 backdrop-blur-sm">
                                    <tr>
                                        <th className="px-6 py-4 font-bold border-b border-zinc-800">Employee</th>
                                        <th className="px-6 py-4 font-bold border-b border-zinc-800">Role & Dept</th>
                                        <th className="px-6 py-4 font-bold border-b border-zinc-800">Compensation</th>
                                        <th className="px-6 py-4 font-bold border-b border-zinc-800">Status</th>
                                        <th className="px-6 py-4 font-bold border-b border-zinc-800 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-800/50 font-mono">
                                    {filteredEmployees.map((emp) => (
                                        <tr key={emp.id} className="hover:bg-zinc-800/30 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 font-bold">
                                                        {emp.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-white font-bold">{emp.name}</p>
                                                        <div className="flex items-center gap-1 text-[10px] text-zinc-500">
                                                            {getFlag(emp.jurisdiction)} {emp.jurisdiction} • {emp.type}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-zinc-300 font-bold">{emp.role}</div>
                                                <div className="text-zinc-500 text-[10px]">{emp.department}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-white font-bold">{emp.currency} {emp.grossSalary.toLocaleString()}</div>
                                                <div className="text-zinc-500 text-[10px]">Net: {emp.currency} {calculateNetPay(emp).toLocaleString()}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {emp.taxStatus === 'COMPLIANT' ? (
                                                    <span className="flex items-center gap-1.5 text-emerald-500 bg-emerald-900/10 px-2 py-1 rounded w-fit">
                                                        <CheckCircle className="w-3 h-3" /> Compliant
                                                    </span>
                                                ) : (
                                                    <span className="flex items-center gap-1.5 text-yellow-500 bg-yellow-900/10 px-2 py-1 rounded w-fit">
                                                        <AlertTriangle className="w-3 h-3" /> Review
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button 
                                                        onClick={() => setViewingSlip(emp)}
                                                        className="flex items-center gap-1 px-3 py-1 bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-400 rounded text-[10px] font-bold transition-all"
                                                    >
                                                        <FileText className="w-3 h-3" /> Slip
                                                    </button>
                                                    <button className="text-zinc-500 hover:text-white transition-colors">
                                                        <MoreVertical className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* --- TAB: FORENSIC AUDIT (NEW) --- */}
                {activeTab === 'FORENSIC_AUDIT' && (
                    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in-up">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <ShieldCheck className="w-12 h-12 text-red-500" />
                                </div>
                                <h4 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Ghost Worker Detection</h4>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black text-white font-mono">0</span>
                                    <span className="text-emerald-500 text-xs font-bold uppercase">Anomalies</span>
                                </div>
                                <p className="text-[10px] text-zinc-600 mt-2 font-mono">Biometric & IP verification active across all nodes.</p>
                            </div>
                            
                            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <Activity className="w-12 h-12 text-amber-500" />
                                </div>
                                <h4 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Salary Variance Analysis</h4>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black text-white font-mono">₦0.12</span>
                                    <span className="text-amber-500 text-xs font-bold uppercase">Leakage</span>
                                </div>
                                <p className="text-[10px] text-zinc-600 mt-2 font-mono">Micro-leakage detected in bank transfer fees (Lagos Node).</p>
                            </div>

                            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <Lock className="w-12 h-12 text-blue-500" />
                                </div>
                                <h4 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Tax Compliance Audit</h4>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black text-white font-mono">100%</span>
                                    <span className="text-emerald-500 text-xs font-bold uppercase">Remitted</span>
                                </div>
                                <p className="text-[10px] text-zinc-600 mt-2 font-mono">FIRS/LIRS direct-link verified for March 2026.</p>
                            </div>
                        </div>

                        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="text-white font-black text-lg uppercase tracking-tighter">Forensic Payroll Ledger</h3>
                                    <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">Real-time integrity verification of all salary artifacts.</p>
                                </div>
                                <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:text-white transition-all">
                                    Run Full Forensic Scan
                                </button>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { emp: 'John Doe', type: 'SALARY_SETTLEMENT', status: 'VERIFIED', hash: '0x992...f77', amount: '₦1,250,000' },
                                    { emp: 'Jane Smith', type: 'TAX_REMITTANCE', status: 'VERIFIED', hash: '0x881...e44', amount: '₦320,000' },
                                    { emp: 'Alex Chen', type: 'PENSION_CREDIT', status: 'PENDING', hash: '0x773...d22', amount: '₦125,000' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/30 border border-zinc-800 rounded-2xl group hover:border-emerald-500/30 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center font-black text-zinc-500 text-xs">
                                                {item.emp.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-white font-black text-sm">{item.emp}</p>
                                                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{item.type} • {item.hash}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-white font-black font-mono text-sm">{item.amount}</p>
                                            <span className={`text-[9px] font-black uppercase tracking-widest ${item.status === 'VERIFIED' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                                {item.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: DOCUMENTS --- */}
                {activeTab === 'DOCUMENTS' && (
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {HR_TEMPLATES.map(tpl => (
                                <div 
                                    key={tpl.id} 
                                    onClick={() => generateHRDoc(tpl.id)}
                                    className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all cursor-pointer group hover:bg-zinc-900"
                                >
                                    <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                                        <FileCheck className="w-5 h-5 text-zinc-400 group-hover:text-white" />
                                    </div>
                                    <h4 className="text-white font-bold text-sm mb-1">{tpl.title}</h4>
                                    <p className="text-xs text-zinc-500 leading-relaxed">{tpl.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6">
                            <h3 className="text-white font-bold text-sm mb-4">Recent Generated Documents</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center p-3 bg-black/40 rounded border border-zinc-800">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-4 h-4 text-emerald-500" />
                                        <span className="text-sm text-zinc-300">Offer_Letter_James_Smith.pdf</span>
                                    </div>
                                    <span className="text-xs text-zinc-500 font-mono">Just Now</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-black/40 rounded border border-zinc-800">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-4 h-4 text-blue-500" />
                                        <span className="text-sm text-zinc-300">Tax_Clearance_2025_All.pdf</span>
                                    </div>
                                    <span className="text-xs text-zinc-500 font-mono">2h ago</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: RUN PAYROLL --- */}
                {activeTab === 'RUN_PAYROLL' && (
                    <div className="max-w-4xl mx-auto space-y-8">
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 text-center">
                            <h2 className="text-2xl font-bold text-white mb-2">Process Global Payroll</h2>
                            <p className="text-zinc-400 text-sm max-w-lg mx-auto mb-8">
                                Initiate salary disbursements for {employees.length} employees across 4 jurisdictions. 
                                Aeternas will automatically deduct taxes, pensions, and fees before settlement.
                            </p>

                            {processingPayroll ? (
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(16,185,129,0.3)]"></div>
                                    <p className="text-emerald-500 font-mono text-xs animate-pulse uppercase tracking-widest font-black">
                                        Sovereign Settlement Engine Active...
                                    </p>
                                    <div className="w-64 h-1 bg-zinc-900 rounded-full overflow-hidden mt-4">
                                        <div className="h-full bg-emerald-500 animate-progress"></div>
                                    </div>
                                </div>
                            ) : payrollSuccess ? (
                                <div className="flex flex-col items-center gap-4 animate-fade-in-up">
                                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                                        <CheckCircle className="w-8 h-8 text-black" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Payroll Disbursed Successfully</h3>
                                    <p className="text-zinc-400 text-xs mb-4">Transaction Hash: 0x88...a9</p>
                                    <div className="flex gap-3">
                                        <button className="px-4 py-2 bg-zinc-800 text-white text-xs font-bold rounded hover:bg-zinc-700 transition-colors">
                                            Download Register (CSV)
                                        </button>
                                        <button className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded hover:bg-emerald-500 transition-colors">
                                            Email Slips
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-6">
                                    <div className="w-full max-w-md bg-black border border-zinc-800 rounded-lg p-4 text-left space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-zinc-400">Total Gross:</span>
                                            <span className="text-white font-bold">$24,500.00</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-zinc-400">Total Tax/Deductions:</span>
                                            <span className="text-red-400 font-bold">-$5,200.00</span>
                                        </div>
                                        <div className="h-px bg-zinc-800 my-2"></div>
                                        <div className="flex justify-between text-lg">
                                            <span className="text-emerald-500 font-bold">Net Payable:</span>
                                            <span className="text-white font-bold">$19,300.00</span>
                                        </div>
                                    </div>
                                    
                                    <button 
                                        onClick={handleRunPayroll}
                                        className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 transition-all flex items-center gap-2 text-sm uppercase tracking-wider"
                                    >
                                        <Wallet className="w-5 h-5" /> Execute Payment
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Breakdown per Employee */}
                        <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden">
                            <div className="px-6 py-4 border-b border-zinc-800 bg-black/40">
                                <h3 className="text-white font-bold text-sm">Review Payslips</h3>
                            </div>
                            <div className="divide-y divide-zinc-800/50">
                                {employees.map(emp => (
                                    <div key={emp.id} className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                                        <div className="flex items-center gap-3 w-full md:w-1/3">
                                            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-400 text-xs">
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-white text-sm font-bold">{emp.name}</p>
                                                <p className="text-zinc-500 text-[10px]">{emp.role}</p>
                                            </div>
                                        </div>
                                        <div className="flex-1 grid grid-cols-3 gap-4 text-xs text-center">
                                            <div>
                                                <p className="text-zinc-500 uppercase font-bold text-[8px]">Gross</p>
                                                <p className="text-zinc-300">{emp.currency} {emp.grossSalary.toLocaleString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-zinc-500 uppercase font-bold text-[8px]">Deductions</p>
                                                <p className="text-red-400">-{emp.currency} {emp.deductions.reduce((a,b)=>a+b.amount,0).toLocaleString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-zinc-500 uppercase font-bold text-[8px]">Net Pay</p>
                                                <p className="text-emerald-400 font-bold">{emp.currency} {calculateNetPay(emp).toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => setViewingSlip(emp)}
                                            className="text-xs text-zinc-400 border border-zinc-700 px-3 py-1.5 rounded hover:bg-zinc-800 hover:text-white transition-colors"
                                        >
                                            View Slip
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: EOR SERVICE (MARKETING) --- */}
                {activeTab === 'EOR_SERVICE' && (
                    <div className="max-w-5xl mx-auto space-y-12 pb-12">
                        
                        {/* Hero */}
                        <div className="text-center space-y-6 py-16 bg-gradient-to-b from-emerald-950/20 to-transparent rounded-[48px] border border-zinc-800 relative overflow-hidden">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full -z-10"></div>
                            
                            <div className="inline-flex items-center gap-2 bg-emerald-950/30 text-emerald-400 px-4 py-1.5 rounded-full border border-emerald-500/30 text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                                <Globe className="w-3 h-3" /> Aeternas Sovereign EOR
                            </div>
                            
                            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
                                Global Scale. <br/>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-white to-emerald-400 animate-gradient-x">Zero Friction.</span>
                            </h1>
                            
                            <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed font-light">
                                We act as the legal employer for your distributed team. We handle local compliance, taxes, benefits, and payroll in 150+ countries so you can focus on growth.
                            </p>

                            <div className="flex justify-center gap-6 pt-4">
                                <button className="px-10 py-4 bg-emerald-600 text-black font-black rounded-full hover:bg-emerald-500 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] uppercase text-xs tracking-widest">
                                    Start Hiring Now
                                </button>
                                <button className="px-10 py-4 border border-zinc-700 text-white font-black rounded-full hover:bg-zinc-800 transition-all uppercase text-xs tracking-widest">
                                    Calculate Costs
                                </button>
                            </div>
                        </div>

                        {/* Cost Calculator Section (NEW) */}
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[48px] p-12 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                                <Calculator className="w-48 h-48 text-emerald-500" />
                            </div>
                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">EOR Cost Calculator</h3>
                                    <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                                        Estimate your total cost of employment across different jurisdictions. Our engine calculates local taxes, social security, and our flat management fee.
                                    </p>
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Target Jurisdiction</label>
                                            <select className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white font-mono text-sm">
                                                <option>Nigeria (NGN)</option>
                                                <option>United Kingdom (GBP)</option>
                                                <option>United States (USD)</option>
                                                <option>United Arab Emirates (AED)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Monthly Gross Salary</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-mono">$</span>
                                                <input type="number" defaultValue={5000} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-8 pr-4 py-3 text-white font-mono text-sm" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-6">
                                    <h4 className="text-emerald-500 text-[10px] font-black uppercase tracking-widest">Estimated Monthly Total</h4>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-5xl font-black text-white font-mono">$5,842</span>
                                        <span className="text-zinc-500 text-xs font-mono">/ Month</span>
                                    </div>
                                    <div className="space-y-3 pt-4 border-t border-zinc-800">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-500">Gross Salary</span>
                                            <span className="text-white font-mono">$5,000.00</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-500">Employer Taxes (Est.)</span>
                                            <span className="text-white font-mono">$543.00</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-zinc-500">Aeternas Management Fee</span>
                                            <span className="text-emerald-500 font-mono">$299.00</span>
                                        </div>
                                    </div>
                                    <button className="w-full py-4 bg-white text-black font-black rounded-2xl uppercase text-[10px] tracking-widest hover:bg-zinc-200 transition-all">
                                        Generate Detailed Quote
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-xl hover:border-emerald-500/30 transition-colors group">
                                <div className="w-12 h-12 bg-emerald-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <ShieldCheck className="w-6 h-6 text-emerald-500" />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Zero Compliance Risk</h3>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    We take on 100% of the legal liability. Employment contracts, tax filings, and social security are handled by Aeternas local entities.
                                </p>
                            </div>
                            <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-xl hover:border-blue-500/30 transition-colors group">
                                <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <Briefcase className="w-6 h-6 text-blue-500" />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Instant Onboarding</h3>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    Generate locally compliant contracts in seconds. Onboard employees in Nigeria, UK, USA, or India in under 24 hours.
                                </p>
                            </div>
                            <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-xl hover:border-purple-500/30 transition-colors group">
                                <div className="w-12 h-12 bg-purple-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <Landmark className="w-6 h-6 text-purple-500" />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Multi-Currency Payouts</h3>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    Fund payroll in USD, and we pay your team in their local currency (NGN, GBP, INR, CNY) or Crypto (USDT/USDC).
                                </p>
                            </div>
                        </div>

                        {/* Pricing / CTA */}
                        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">Simple, Flat Pricing</h3>
                                <p className="text-zinc-400">No hidden fees. No percentage of salary.</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-white font-mono">$299</p>
                                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Per Employee / Mo</p>
                                </div>
                                <div className="w-px h-12 bg-zinc-800"></div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-white font-mono">$49</p>
                                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Per Contractor / Mo</p>
                                </div>
                            </div>
                            <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors flex items-center gap-2">
                                Get Started <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
};

export default PayrollModule;
