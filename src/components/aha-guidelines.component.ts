
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aha-guidelines',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-5xl mx-auto space-y-10 p-8 bg-white rounded-xl shadow-sm border border-slate-200">
      
      <!-- Header -->
      <div class="border-b-2 border-indigo-100 pb-6">
        <h2 class="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">AHA/ACC 2018 Guidelines</h2>
        <div class="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-lg italic text-lg text-slate-700 leading-relaxed shadow-sm">
          "The guideline emphasizes a <span class="font-bold text-indigo-900">Patient-Clinician Risk Discussion</span>. We focus on matching the intensity of statin therapy to the absolute risk of ASCVD. While we re-introduced an LDL threshold of 70 mg/dL for the very highest risk, for primary prevention, it is about the Benefit-Risk Ratio."
        </div>
      </div>

      <!-- 4 Statin Benefit Groups -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-slate-700 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">1</div>
          <h3 class="text-2xl font-bold text-slate-800">The 4 Statin Benefit Groups</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-slate-50 p-6 rounded-lg border-t-4 border-slate-600 shadow-sm">
            <h4 class="text-xl font-bold text-slate-900 mb-2">1. Secondary Prevention</h4>
            <p class="text-slate-600 text-sm mb-4">Clinical ASCVD (ACS, MI, Stable Angina, Stroke, TIA, PAD).</p>
            <div class="bg-white p-3 rounded border border-slate-200 text-sm">
              <p><strong>Very High Risk:</strong> Multiple major ASCVD events or 1 event + multiple high-risk conditions. <br><span class="text-indigo-700">Rx: High Intensity Statin + Ezetimibe + PCSK9i (Goal LDL < 70).</span></p>
              <p class="mt-2"><strong>Stable ASCVD:</strong> <br><span class="text-indigo-700">Rx: High Intensity Statin.</span></p>
            </div>
          </div>

          <div class="bg-slate-50 p-6 rounded-lg border-t-4 border-slate-600 shadow-sm">
             <h4 class="text-xl font-bold text-slate-900 mb-2">2. Severe Hypercholesterolemia</h4>
             <p class="text-slate-600 text-sm mb-4">LDL-C ≥ 190 mg/dL (Primary Hypercholesterolemia).</p>
             <div class="bg-white p-3 rounded border border-slate-200 text-sm">
              <p>Do not calculate 10-year risk.</p>
              <p class="mt-2 text-indigo-700">Rx: High Intensity Statin immediately.</p>
            </div>
          </div>

          <div class="bg-slate-50 p-6 rounded-lg border-t-4 border-slate-600 shadow-sm">
             <h4 class="text-xl font-bold text-slate-900 mb-2">3. Diabetes Mellitus</h4>
             <p class="text-slate-600 text-sm mb-4">Adults 40-75 years old with Diabetes.</p>
             <div class="bg-white p-3 rounded border border-slate-200 text-sm">
              <p><strong>Moderate Intensity Statin</strong> regardless of 10-year risk score.</p>
              <p class="mt-2">Consider <strong>High Intensity</strong> if 10-year risk ≥ 20% or multiple risk factors.</p>
            </div>
          </div>

          <div class="bg-slate-50 p-6 rounded-lg border-t-4 border-slate-600 shadow-sm">
             <h4 class="text-xl font-bold text-slate-900 mb-2">4. Primary Prevention</h4>
             <p class="text-slate-600 text-sm mb-4">Adults 40-75y, No Diabetes, LDL 70-189 mg/dL.</p>
             <div class="bg-white p-3 rounded border border-slate-200 text-sm">
              <p>Use <strong>Pooled Cohort Equations (PCE)</strong> to estimate 10-year risk.</p>
              <p class="mt-2 text-indigo-700">Guide therapy based on risk strata (Low, Borderline, Intermediate, High).</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Risk Enhancers -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-slate-700 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">2</div>
          <h3 class="text-2xl font-bold text-slate-800">Risk Enhancers & Clinician Discussion</h3>
        </div>
        <p class="text-slate-600">If risk decision is uncertain (e.g., Borderline 5-7.5% or Intermediate 7.5-20%), the presence of <strong>Risk Enhancers</strong> favors statin initiation.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 bg-yellow-50 p-6 rounded-xl border border-yellow-200">
          <ul class="space-y-2 text-sm text-slate-800">
             <li class="flex items-center gap-2">✅ Family History of premature ASCVD (M<55, F<65)</li>
             <li class="flex items-center gap-2">✅ Primary Hypercholesterolemia (LDL 160-189)</li>
             <li class="flex items-center gap-2">✅ Metabolic Syndrome (3/5 criteria)</li>
             <li class="flex items-center gap-2">✅ Chronic Kidney Disease (eGFR 15-59)</li>
             <li class="flex items-center gap-2">✅ Chronic Inflammatory Conditions (Psoriasis, RA, HIV)</li>
          </ul>
          <ul class="space-y-2 text-sm text-slate-800">
             <li class="flex items-center gap-2">✅ Premature Menopause (<40y) or Pre-eclampsia</li>
             <li class="flex items-center gap-2">✅ High Risk Race/Ethnicity (e.g., South Asian)</li>
             <li class="flex items-center gap-2">✅ Lp(a) ≥ 50 mg/dL</li>
             <li class="flex items-center gap-2">✅ ApoB ≥ 130 mg/dL</li>
             <li class="flex items-center gap-2">✅ hs-CRP ≥ 2.0 mg/L</li>
             <li class="flex items-center gap-2">✅ ABI < 0.9</li>
          </ul>
        </div>
      </section>

      <!-- CAC Scoring -->
      <section class="space-y-6">
         <div class="flex items-center gap-3">
          <div class="bg-slate-700 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">3</div>
          <h3 class="text-2xl font-bold text-slate-800">Role of CAC Scoring</h3>
        </div>
        <p class="text-slate-600">If risk status remains uncertain after considering enhancers, measure <strong>Coronary Artery Calcium (CAC)</strong>.</p>
        
        <div class="grid grid-cols-3 gap-4 text-center">
           <div class="bg-green-100 p-4 rounded-lg border border-green-200">
              <h4 class="font-bold text-green-800 text-xl">Score 0</h4>
              <p class="text-xs text-green-900 mt-2">Low Risk. Consider withholding statin (unless diabetes/smoking/fam hx present). Reassess in 5-10y.</p>
           </div>
           <div class="bg-yellow-100 p-4 rounded-lg border border-yellow-200">
              <h4 class="font-bold text-yellow-800 text-xl">Score 1-99</h4>
              <p class="text-xs text-yellow-900 mt-2">Favors Statin. Initiate Moderate Intensity statin therapy.</p>
           </div>
           <div class="bg-red-100 p-4 rounded-lg border border-red-200">
              <h4 class="font-bold text-red-800 text-xl">Score ≥ 100</h4>
              <p class="text-xs text-red-900 mt-2">Indicates Futile Event Risk. Initiate Statin Therapy immediately.</p>
           </div>
        </div>
      </section>

    </div>
  `
})
export class AhaGuidelinesComponent {}
