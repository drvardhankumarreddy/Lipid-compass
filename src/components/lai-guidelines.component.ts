
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lai-guidelines',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-5xl mx-auto space-y-10 p-8 bg-white rounded-xl shadow-sm border border-slate-200">
      
      <!-- Header / Philosophy -->
      <div class="border-b-2 border-red-100 pb-6">
        <h2 class="text-4xl font-extrabold text-red-900 mb-4 tracking-tight">Lipid Association of India (LAI) 2023</h2>
        
        <div class="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg italic text-lg text-slate-700 leading-relaxed shadow-sm">
          "The Asian Indian Phenotype is distinct: premature onset of CAD (a decade earlier), high triglycerides, low HDL-C, and elevated levels of Lp(a). We cannot rely solely on Western risk charts. Our approach must be <span class="font-bold text-red-700">Aggressive, Earlier, and Lower</span>."
        </div>
      </div>

      <!-- Section 1: Risk Factors Comprehensive List -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">1</div>
          <h3 class="text-2xl font-bold text-slate-800">Comprehensive Risk Factors</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Major RFs -->
          <div class="bg-slate-50 p-5 rounded-lg border border-slate-200">
            <h4 class="font-bold text-red-800 border-b border-red-200 pb-2 mb-3">Major ASCVD Risk Factors</h4>
            <ul class="space-y-2 text-sm text-slate-700">
              <li>• <strong>Age</strong>: Males ≥ 45y, Females ≥ 55y</li>
              <li>• <strong>Family History</strong> of premature ASCVD (M &lt; 55, F &lt; 65)</li>
              <li>• <strong>Current Smoking</strong> or Tobacco use</li>
              <li>• <strong>Hypertension</strong> (≥ 140/90 or on meds)</li>
              <li>• <strong>Low HDL-C</strong> (M &lt; 40, F &lt; 50 mg/dL)</li>
            </ul>
          </div>

          <!-- High Risk Features -->
          <div class="bg-slate-50 p-5 rounded-lg border border-slate-200">
            <h4 class="font-bold text-red-800 border-b border-red-200 pb-2 mb-3">High-Risk Features</h4>
            <ul class="space-y-2 text-sm text-slate-700">
              <li>• <strong>CKD</strong> Stage 3B or 4 (eGFR 15-44)</li>
              <li>• <strong>ApoB</strong> > 130 mg/dL</li>
              <li>• <strong>Lp(a)</strong> ≥ 50 mg/dL</li>
              <li>• <strong>Metabolic Syndrome</strong></li>
              <li>• <strong>NAFLD</strong> with Fibrosis (Grade 2/3)</li>
              <li>• <strong>Extreme Single Risk Factor</strong> (BP>180/110, LDL>190, Smoking >20/day)</li>
              <li>• <strong>CAC Score</strong> 1-99 (and &lt;75th percentile)</li>
            </ul>
          </div>

          <!-- Risk Modifiers -->
          <div class="bg-slate-50 p-5 rounded-lg border border-slate-200">
            <h4 class="font-bold text-red-800 border-b border-red-200 pb-2 mb-3">Risk Modifiers</h4>
            <ul class="space-y-2 text-sm text-slate-700">
              <li>• Lp(a) 20-49 mg/dL</li>
              <li>• High Polygenic Risk Score</li>
              <li>• Chronic Inflammatory (RA, HIV, Psoriasis)</li>
              <li>• <strong>Female Specific</strong>: PCOS, Gestational DM, Pre-eclampsia, Premature Menopause</li>
              <li>• Triglycerides > 150 mg/dL</li>
              <li>• hs-CRP > 2 mg/L</li>
              <li>• Waist: M > 90cm, F > 80cm</li>
              <li>• Air Pollution Exposure</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Section 2: Risk Categories & Targets -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">2</div>
          <h3 class="text-2xl font-bold text-slate-800">Risk Categories & Therapeutic Goals</h3>
        </div>

        <div class="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-100 text-slate-700 uppercase font-bold text-xs">
              <tr>
                <th class="px-6 py-4">Risk Category</th>
                <th class="px-6 py-4 w-1/3">Criteria Definition</th>
                <th class="px-6 py-4 text-center">LDL-C Goal</th>
                <th class="px-6 py-4 text-center">Non-HDL Goal</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <!-- Extreme B -->
              <tr class="bg-red-50">
                <td class="px-6 py-4 font-bold text-red-900 text-base">Extreme Risk Group B</td>
                <td class="px-6 py-4 text-slate-700">
                  <strong>ASCVD + High Risk Feature</strong><br>
                  (e.g., MI + Diabetes, MI + FH, MI + Polyvascular disease, Recurrent ACS within 2 years)
                </td>
                <td class="px-6 py-4 text-center font-extrabold text-red-700 text-lg">≤ 30 mg/dL</td>
                <td class="px-6 py-4 text-center font-bold text-red-700">≤ 60 mg/dL</td>
              </tr>
              <!-- Extreme A -->
              <tr class="bg-red-50/50">
                <td class="px-6 py-4 font-bold text-red-800 text-base">Extreme Risk Group A</td>
                <td class="px-6 py-4 text-slate-700">
                  <strong>Established ASCVD</strong><br>
                  (History of MI, Angina, Stroke, TIA, Peripheral Artery Disease)
                </td>
                <td class="px-6 py-4 text-center font-bold text-red-700 text-base">&lt; 50 mg/dL<br><span class="text-xs text-slate-500 font-normal">(Optional ≤30)</span></td>
                <td class="px-6 py-4 text-center font-bold text-red-700">&lt; 80 mg/dL</td>
              </tr>
              <!-- Very High -->
              <tr>
                <td class="px-6 py-4 font-bold text-slate-800">Very High Risk</td>
                <td class="px-6 py-4 text-slate-600">
                  • Diabetes + Target Organ Damage OR ≥2 Major RFs<br>
                  • Severe CKD (Stage 4/5)<br>
                  • Familial Hypercholesterolemia + 1 Major RF<br>
                  • CAC Score ≥ 100 or Plaque present
                </td>
                <td class="px-6 py-4 text-center font-bold text-slate-900">&lt; 50 mg/dL</td>
                <td class="px-6 py-4 text-center text-slate-600">&lt; 80 mg/dL</td>
              </tr>
              <!-- High -->
              <tr>
                <td class="px-6 py-4 font-bold text-slate-800">High Risk</td>
                <td class="px-6 py-4 text-slate-600">
                  • Diabetes (without organ damage)<br>
                  • 3 Major Risk Factors<br>
                  • Moderate CKD (Stage 3)<br>
                  • LDL-C ≥ 190 mg/dL<br>
                  • Any 1 "High Risk Feature" present
                </td>
                <td class="px-6 py-4 text-center font-bold text-slate-900">&lt; 70 mg/dL</td>
                <td class="px-6 py-4 text-center text-slate-600">&lt; 100 mg/dL</td>
              </tr>
              <!-- Moderate -->
              <tr>
                <td class="px-6 py-4 font-bold text-slate-800">Moderate Risk</td>
                <td class="px-6 py-4 text-slate-600">
                  • 2 Major ASCVD Risk Factors
                </td>
                <td class="px-6 py-4 text-center font-bold text-slate-900">&lt; 100 mg/dL</td>
                <td class="px-6 py-4 text-center text-slate-600">&lt; 130 mg/dL</td>
              </tr>
              <!-- Low -->
              <tr>
                <td class="px-6 py-4 font-bold text-slate-800">Low Risk</td>
                <td class="px-6 py-4 text-slate-600">
                  • 0-1 Major ASCVD Risk Factor
                </td>
                <td class="px-6 py-4 text-center font-bold text-slate-900">&lt; 100 mg/dL</td>
                <td class="px-6 py-4 text-center text-slate-600">&lt; 130 mg/dL</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Section 3: Management Algorithm -->
      <section class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">3</div>
          <h3 class="text-2xl font-bold text-slate-800">Treatment Algorithm</h3>
        </div>
        
        <div class="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl border border-slate-200">
          <ol class="relative border-l border-slate-300 ml-4 space-y-8">
            <li class="mb-4 ml-6">
              <span class="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                <span class="text-blue-800 font-bold">1</span>
              </span>
              <h4 class="font-bold text-slate-900 mb-2">Step 1: High-Intensity Statin</h4>
              <p class="text-slate-600 text-sm">Initiate Atorvastatin 40-80 mg or Rosuvastatin 20-40 mg. Aim for maximum tolerated dose.</p>
            </li>
            <li class="mb-4 ml-6">
              <span class="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                <span class="text-blue-800 font-bold">2</span>
              </span>
              <h4 class="font-bold text-slate-900 mb-2">Step 2: Add Ezetimibe</h4>
              <p class="text-slate-600 text-sm">If LDL-C goals are not met after 4-6 weeks (e.g., remaining > 30 or > 50 mg/dL), add Ezetimibe 10mg.</p>
            </li>
            <li class="mb-4 ml-6">
              <span class="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                <span class="text-blue-800 font-bold">3</span>
              </span>
              <h4 class="font-bold text-slate-900 mb-2">Step 3: Add Non-Statin Therapies</h4>
              <p class="text-slate-600 text-sm">Consider PCSK9 Inhibitors (Evolocumab/Alirocumab) or Bempedoic Acid if targets still missed. For Extreme Risk B, combination therapy can be started upfront.</p>
            </li>
            <li class="ml-6">
               <span class="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -left-4 ring-4 ring-white">
                <span class="text-blue-800 font-bold">4</span>
              </span>
              <h4 class="font-bold text-slate-900 mb-2">Hypertriglyceridemia Management</h4>
              <p class="text-slate-600 text-sm">If TG > 150 mg/dL despite statins, consider Icosapent Ethyl (2g BD) or Fenofibrates/Saroglitazar (in Diabetes/MetS).</p>
            </li>
          </ol>
        </div>
      </section>

    </div>
  `
})
export class LaiGuidelinesComponent {}
