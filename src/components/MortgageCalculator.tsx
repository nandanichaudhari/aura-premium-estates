import React, { useState, useEffect } from 'react';
import { DollarSign, Percent, Calendar, PieChart, Info, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface MortgageCalculatorProps {
  initialAmount?: number;
}

export default function MortgageCalculator({ initialAmount = 1000000 }: MortgageCalculatorProps) {
  const [loanAmount, setLoanAmount] = useState(initialAmount);
  const [interestRate, setInterestRate] = useState(6.5);
  const [tenureYears, setTenureYears] = useState(25);

  const [monthlyEMI, setMonthlyEMI] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  // Keep loanAmount synced if prop changes
  useEffect(() => {
    if (initialAmount) {
      setLoanAmount(initialAmount);
    }
  }, [initialAmount]);

  useEffect(() => {
    // EMI Formula: [P x R x (1+R)^N]/[((1+R)^N)-1]
    const p = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;

    if (r === 0) {
      const emi = p / n;
      setMonthlyEMI(emi);
      setTotalPayment(p);
      setTotalInterest(0);
      return;
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPay = emi * n;
    const totalInt = totalPay - p;

    setMonthlyEMI(emi);
    setTotalPayment(totalPay);
    setTotalInterest(totalInt);
  }, [loanAmount, interestRate, tenureYears]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // SVG pie chart properties
  const principalPercentage = (loanAmount / totalPayment) * 100 || 0;
  const interestPercentage = (totalInterest / totalPayment) * 100 || 0;

  // Pie chart drawing helper (SVG strokeDasharray)
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (interestPercentage / 100) * circumference;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Sliders Input Panel */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-lg">
              <PieChart className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-sans font-bold text-[#0F2D52]">
              Smart Mortgage & EMI Calculator
            </h3>
          </div>
          <p className="text-xs text-gray-500 font-sans font-light leading-relaxed mb-6">
            Instantly simulate your monthly payment schedules based on current bank partner prime interest rates.
          </p>

          {/* Loan Amount */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#D4AF37]" />
                Loan Amount
              </span>
              <span className="text-base font-bold text-[#0F2D52] bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">
                {formatCurrency(loanAmount)}
              </span>
            </div>
            <input
              id="slider-loan-amount"
              type="range"
              min="50000"
              max="10000000"
              step="50000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(parseInt(e.target.value))}
              className="w-full accent-[#0F2D52] cursor-pointer h-1.5 bg-gray-100 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
              <span>$50K</span>
              <span>$5.0M</span>
              <span>$10.0M</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                <Percent className="w-3.5 h-3.5 text-[#D4AF37]" />
                Interest Rate (p.a.)
              </span>
              <span className="text-base font-bold text-[#0F2D52] bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">
                {interestRate}%
              </span>
            </div>
            <input
              id="slider-interest-rate"
              type="range"
              min="2.0"
              max="15.0"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value))}
              className="w-full accent-[#0F2D52] cursor-pointer h-1.5 bg-gray-100 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
              <span>2.0%</span>
              <span>8.5%</span>
              <span>15.0%</span>
            </div>
          </div>

          {/* Tenure Years */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Loan Tenure (Years)
              </span>
              <span className="text-base font-bold text-[#0F2D52] bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">
                {tenureYears} Years
              </span>
            </div>
            <input
              id="slider-tenure"
              type="range"
              min="5"
              max="40"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(parseInt(e.target.value))}
              className="w-full accent-[#0F2D52] cursor-pointer h-1.5 bg-gray-100 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
              <span>5 Years</span>
              <span>20 Years</span>
              <span>40 Years</span>
            </div>
          </div>
        </div>

        {/* Results Visual Circle Dashboard */}
        <div className="w-full md:w-80 p-6 rounded-2xl bg-gray-50 border border-gray-100/80 flex flex-col items-center">
          {/* Circular Donut Diagram */}
          <div className="relative w-36 h-36 flex items-center justify-center mb-6">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              {/* Principal Track */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="stroke-gray-200 fill-none"
                strokeWidth="10"
              />
              {/* Interest Arc */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="stroke-[#D4AF37] fill-none"
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">
                MONTHLY EMI
              </span>
              <span className="text-lg font-sans font-bold text-[#0F2D52] -mt-1 leading-none">
                {formatCurrency(monthlyEMI)}
              </span>
            </div>
          </div>

          {/* Split breakups */}
          <div className="w-full space-y-3.5 text-xs">
            {/* Principal Row */}
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                <span className="w-3 h-3 rounded bg-gray-200 block" />
                Principal Amount
              </span>
              <span className="font-bold text-gray-800">
                {formatCurrency(loanAmount)} ({principalPercentage.toFixed(0)}%)
              </span>
            </div>

            {/* Interest Row */}
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                <span className="w-3 h-3 rounded bg-[#D4AF37] block" />
                Total Interest Payable
              </span>
              <span className="font-bold text-[#D4AF37]">
                {formatCurrency(totalInterest)} ({interestPercentage.toFixed(0)}%)
              </span>
            </div>

            <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-sm">
              <span className="font-bold text-gray-700">Total Payments</span>
              <span className="font-extrabold text-[#0F2D52]">{formatCurrency(totalPayment)}</span>
            </div>
          </div>

          {/* Quick Disclaimer / Support tip */}
          <div className="mt-5 p-3 rounded-lg bg-white border border-gray-100 w-full text-[10px] text-gray-400 font-sans leading-relaxed flex gap-1.5 items-start">
            <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>
              Partner banks (such as Chase and HSBC Private Bank) offer custom rate discounts to Aura clients.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
