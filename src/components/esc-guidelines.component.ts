
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-esc-guidelines',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-5xl mx-auto space-y-10 p-8 bg-white rounded-xl shadow-sm border border-slate-200">
      
      <!-- Header -->
      <div class="border-b-2 border-blue-100 pb-6">
        <h2 class="text-4xl font-extrabold text-blue-900 mb-4 tracking-tight">ESC/EAS 2019/2025 Guidelines</h2>
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg italic text-lg text-slate-700 leading-relaxed shadow-sm">
          "<strong>The Lower, The Better.</strong> LDL-C is causal for atherosclerosis. There is no lower limit of safety known. We base our recommendations on Total Cardiovascular Risk, utilizing the SCORE2 algorithm calibrated to distinct European risk regions."
        </div>
      </div>

      <!-- Section 1: Detailed Risk Categories -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">1</div>
          <h3 class="text-2xl font-bold text-slate-800">Risk Categories Defined</h3>
        </div>
        
        <div class="space-y-4">
          
          <!-- Very High Risk -->
          <div class="border border-red-200 rounded-lg overflow-hidden">
             <div class="bg-red-50 px-6 py-3 border-b border-red-100 flex justify-between">
                <h4 class="font-bold text-red-900">Very High Risk</h4>
                <span class="font-bold text-red-700">Target: &lt; 55 mg/dL (&ge;50% reduction)</span>
             </div>
             <div class="p-6 bg-white grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
                <ul class="space-y-2">
                   <li>• <strong>Documented ASCVD</strong> (Clinical or Imaging)</li>
                   <li>• <strong>Diabetes Mellitus</strong> with Target Organ Damage</li>
                   <li>• <strong>Diabetes Mellitus</strong> with ≥ 3 Major Risk Factors</li>
                   <li>• <strong>Early Onset T1DM</strong> (>20 years duration)</li>
                </ul>
                <ul class="space-y-2">
                   <li>• <strong>Severe CKD</strong> (eGFR < 30)</li>
                   <li>• <strong>Familial Hypercholesterolemia</strong> with ASCVD or another Major RF</li>
                   <li>• <strong>SCORE2</strong> ≥ 10% (or ≥ 15% if age ≥ 70)</li>
                </ul>
             </div>
          </div>

          <!-- High Risk -->
          <div class="border border-orange-200 rounded-lg overflow-hidden">
             <div class="bg-orange-50 px-6 py-3 border-b border-orange-100 flex justify-between">
                <h4 class="font-bold text-orange-900">High Risk</h4>
                <span class="font-bold text-orange-700">Target: &lt; 70 mg/dL (&ge;50% reduction)</span>
             </div>
             <div class="p-6 bg-white grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
                <ul class="space-y-2">
                   <li>• <strong>Markedly Elevated Single RF</strong> (e.g., TC>310, LDL>190, BP≥180/110)</li>
                   <li>• <strong>Familial Hypercholesterolemia</strong> without other RFs</li>
                   <li>• <strong>Diabetes Mellitus</strong> duration ≥ 10 years (without TOD)</li>
                </ul>
                <ul class="space-y-2">
                   <li>• <strong>Moderate CKD</strong> (eGFR 30-59)</li>
                   <li>• <strong>SCORE2</strong> 5% to < 10% (or 7.5-15% if age ≥ 70)</li>
                </ul>
             </div>
          </div>

          <!-- Moderate Risk -->
          <div class="border border-yellow-200 rounded-lg overflow-hidden">
             <div class="bg-yellow-50 px-6 py-3 border-b border-yellow-100 flex justify-between">
                <h4 class="font-bold text-yellow-900">Moderate Risk</h4>
                <span class="font-bold text-yellow-700">Target: &lt; 100 mg/dL</span>
             </div>
             <div class="p-6 bg-white text-sm text-slate-700">
                <ul class="space-y-2">
                   <li>• Young patients (T1DM < 35y or T2DM < 50y) with DM duration < 10 years, no other RFs.</li>
                   <li>• <strong>SCORE2</strong> 1% to < 5% (or 5-7.5% if age ≥ 70)</li>
                </ul>
             </div>
          </div>

          <!-- Low Risk -->
          <div class="border border-green-200 rounded-lg overflow-hidden">
             <div class="bg-green-50 px-6 py-3 border-b border-green-100 flex justify-between">
                <h4 class="font-bold text-green-900">Low Risk</h4>
                <span class="font-bold text-green-700">Target: &lt; 116 mg/dL</span>
             </div>
             <div class="p-6 bg-white text-sm text-slate-700">
                <ul class="space-y-2">
                   <li>• <strong>SCORE2</strong> < 1%</li>
                </ul>
             </div>
          </div>

        </div>
      </section>

      <!-- Section 2: SCORE2 Methodology -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">2</div>
          <h3 class="text-2xl font-bold text-slate-800">Methodology: SCORE2 & SCORE2-OP</h3>
        </div>
        <p class="text-slate-600">
          The <strong>Systematic Coronary Risk Evaluation (SCORE)</strong> has been updated to <strong>SCORE2</strong> (for ages 40-69) and <strong>SCORE2-OP</strong> (Older Persons, 70+). 
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
           <div class="bg-slate-50 p-4 rounded border border-slate-200">
              <h5 class="font-bold text-slate-800 mb-2">What it estimates</h5>
              <p class="text-sm text-slate-600">10-year risk of <strong>Fatal and Non-Fatal</strong> cardiovascular events (MI, Stroke). <br>(*Previous SCORE was Fatal only).</p>
           </div>
           <div class="bg-slate-50 p-4 rounded border border-slate-200">
              <h5 class="font-bold text-slate-800 mb-2">Regional Calibration</h5>
              <p class="text-sm text-slate-600">Europe is divided into Low, Moderate, High, and Very High-risk regions. The charts must be calibrated to the country of residence.</p>
           </div>
        </div>
      </section>

      <!-- Section 3: Special Targets -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">3</div>
          <h3 class="text-2xl font-bold text-slate-800">Recurrent Events & Imaging</h3>
        </div>
        
        <div class="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
           <h4 class="font-bold text-blue-900 text-lg mb-2">Recurrent Events Target</h4>
           <p class="text-slate-700 mb-4">
             For patients with ASCVD who experience a second vascular event within 2 years (not necessarily of the same type) while on maximally tolerated statin-based therapy:
           </p>
           <p class="font-extrabold text-blue-800 text-2xl">Consider LDL-C &lt; 40 mg/dL</p>
        </div>

        <ul class="list-disc list-inside space-y-2 text-slate-700 ml-4">
           <li><strong>Imaging:</strong> The presence of plaque on Carotid Ultrasound or CT Angiography (CTCA) automatically reclassifies a patient to <strong>Very High Risk</strong> (if multivessel/severe) or <strong>High Risk</strong>.</li>
           <li><strong>CAC Score:</strong> CAC score is a strong modifier. Scores > 100 Agatston units denote high risk.</li>
        </ul>
      </section>

    </div>
  `
})
export class EscGuidelinesComponent {}
