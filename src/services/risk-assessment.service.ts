
import { Injectable } from '@angular/core';

export interface PatientProfile {
  name: string;
  age: number | null;
  sex: 'Male' | 'Female';
  
  // Vitals
  systolicBP: number | null;
  diastolicBP: number | null;
  waistCircumference: number | null; // cm
  bmi: number | null;

  // Clinical History
  hasASCVD: boolean; // MI, Stroke, PAD
  isRecentACS: boolean;
  hasRecurrentEvents: boolean;
  hasPolyvascularDisease: boolean;
  
  // Conditions
  hasDiabetes: boolean;
  diabetesDuration: number | null;
  hasTargetOrganDamage: boolean; // Retinopathy, Neuropathy, Nephropathy
  
  hasCKD: boolean;
  ckdStage: 'None' | '1' | '2' | '3a' | '3b' | '4' | '5';
  
  hasHypertension: boolean; // Diagnosis/Meds
  
  isSmoker: boolean; // Any tobacco
  smokingType: 'None' | 'Cigarette' | 'Bidi/Chewable/Other';
  cigarettesPerDay: number | null; // > 20 is high risk

  hasFH: boolean; // Familial Hypercholesterolemia
  
  // New Conditions / Risk Modifiers
  hasMetabolicSyndrome: boolean;
  hasNAFLDFibrosis: boolean; // Grade 2/3
  hasHIV: boolean;
  hasChronicInflammatory: boolean; // RA, Psoriasis
  hasPCOS: boolean;
  hasHistoryPreeclampsia: boolean;
  hasPrematureMenopause: boolean;
  hasGestationalDiabetes: boolean;
  
  // Modifiers
  familyHistoryPremature: boolean; // Male <55, Female <65
  airPollutionExposure: boolean;
  highPolygenicRiskScore: boolean;
  southAsianAncestry: boolean; // AHA enhancer
  
  // Lipid Profile & Labs
  tc: number | null;
  ldl: number | null;
  hdl: number | null;
  tg: number | null;
  lpa: number | null; // Lipoprotein(a)
  apob: number | null;
  hsCRP: number | null;
  fastingGlucose: number | null; // for Impaired Fasting Glucose 100-125

  // Imaging
  cacScore: number | null;
  cacPercentileHigh: boolean; // > 75th percentile
  hasCarotidPlaque: boolean; // Plaque in coronary, carotid, or femoral
  abiAbnormal: boolean; // Ankle-brachial index < 0.9

  // Calculated Scores
  ascvdRiskScore: number | null; // AHA Pooled Cohort
  score2: number | null; // ESC SCORE2
  qrisk3: number | null; // UK/Others
}

export interface GuidelineOutput {
  name: string;
  riskCategory: string;
  targetLDL: string; 
  targetLDLValue: number; 
  targetNonHDL?: string;
  strategy: string[];
  rationale: string[];
}

@Injectable({
  providedIn: 'root'
})
export class RiskAssessmentService {

  evaluateLAI(p: PatientProfile): GuidelineOutput {
    let category = 'Low Risk';
    let target = '< 100 mg/dL';
    let targetVal = 100;
    let targetNonHDL = '< 130 mg/dL';
    const rationale: string[] = [];
    const strategy: string[] = [];

    // --- 1. Count Major ASCVD Risk Factors ---
    // Age >=45(M) or >=55(F)
    // Smoking (Any tobacco)
    // High BP (>=140/90 or Meds)
    // Low HDL (M<40, F<50) - Assumption on values if not explicitly provided logic
    let majorRFCount = 0;
    
    if ((p.sex === 'Male' && p.age && p.age >= 45) || (p.sex === 'Female' && p.age && p.age >= 55)) {
      majorRFCount++;
      // rationale.push('Age is a major risk factor.');
    }
    if (p.isSmoker) {
      majorRFCount++;
      // rationale.push('Tobacco use is a major risk factor.');
    }
    if (p.hasHypertension || (p.systolicBP && p.systolicBP >= 140) || (p.diastolicBP && p.diastolicBP >= 90)) {
      majorRFCount++;
      // rationale.push('Hypertension is a major risk factor.');
    }
    if ((p.hdl !== null) && ((p.sex === 'Male' && p.hdl < 40) || (p.sex === 'Female' && p.hdl < 50))) {
      majorRFCount++;
      // rationale.push('Low HDL-C is a major risk factor.');
    }

    // --- 2. Count High-Risk Features ---
    let highRiskFeatureCount = 0;
    const highRiskFeatures: string[] = [];

    if (p.familyHistoryPremature) {
      highRiskFeatureCount++;
      highRiskFeatures.push('Family History of Premature ASCVD');
    }
    if (p.ckdStage === '3b' || p.ckdStage === '4') {
      highRiskFeatureCount++;
      highRiskFeatures.push('CKD Stage 3B or 4');
    }
    if (p.apob && p.apob > 130) {
      highRiskFeatureCount++;
      highRiskFeatures.push('ApoB > 130 mg/dL');
    }
    // Extreme single RF
    if ((p.cigarettesPerDay && p.cigarettesPerDay > 20) || 
        (p.systolicBP && p.systolicBP >= 180) || 
        (p.diastolicBP && p.diastolicBP >= 110) ||
        (p.ldl && p.ldl >= 190) || 
        (p.tc && p.tc >= 310)) {
       // Note: LDL>190 is often Very High Risk standalone, but LAI lists "Extreme elevation of single RF" in high risk list too. 
       // We'll count it here but it might trigger Very High Risk later directly.
       highRiskFeatureCount++;
       highRiskFeatures.push('Extreme elevation of single risk factor (BP, Smoking, or Lipids)');
    }
    if (p.lpa && p.lpa >= 50) {
      highRiskFeatureCount++;
      highRiskFeatures.push('Lp(a) ≥ 50 mg/dL');
    }
    if (p.hasMetabolicSyndrome) {
      highRiskFeatureCount++;
      highRiskFeatures.push('Metabolic Syndrome');
    }
    if (p.hasNAFLDFibrosis) {
      highRiskFeatureCount++;
      highRiskFeatures.push('NAFLD with Fibrosis (Grade 2/3)');
    }
    if (p.cacScore !== null && p.cacScore >= 1 && p.cacScore <= 99 && !p.cacPercentileHigh) {
      highRiskFeatureCount++;
      highRiskFeatures.push('CAC Score 1-99');
    }

    // --- 3. Determine Risk Category (Hierarchy: Extreme B -> A -> Very High -> High -> Moderate -> Low) ---

    // EXTREME RISK GROUP B
    // Definition: ASCVD + High Risk Features (or other severe conditions like recurrent events)
    // Strictly per LAI 2023: ASCVD + (Diabetes OR FH OR CKD>=3b OR Polyvascular OR Recurrent Events OR High CAC)
    if (p.hasASCVD && (
        p.hasDiabetes || 
        p.hasFH || 
        p.hasRecurrentEvents || 
        p.hasPolyvascularDisease || 
        (p.ckdStage === '3b' || p.ckdStage === '4' || p.ckdStage === '5') || 
        (p.cacScore && p.cacScore >= 100)
       )) {
      category = 'Extreme Risk Group B';
      target = '< 30 mg/dL';
      targetVal = 30;
      targetNonHDL = '< 60 mg/dL';
      rationale.push('Established ASCVD + High Risk Features (Diabetes, Recurrent events, Polyvascular, CKD, or FH).');
    }
    // EXTREME RISK GROUP A
    // Definition: Established ASCVD (MI, Stroke, PAD)
    else if (p.hasASCVD) {
      category = 'Extreme Risk Group A';
      target = '< 50 mg/dL';
      targetVal = 50;
      targetNonHDL = '< 80 mg/dL';
      rationale.push('Established ASCVD (MI, Stroke, PAD).');
    }
    // VERY HIGH RISK GROUP
    // No ASCVD, but severe features
    else if (
      (p.hasDiabetes && (p.hasTargetOrganDamage || majorRFCount >= 2)) ||
      (p.cacScore && p.cacScore >= 100) ||
      (p.cacScore && p.cacScore >= 1 && p.cacScore <= 99 && p.cacPercentileHigh) ||
      (p.hasCarotidPlaque || p.abiAbnormal) || // Subclinical Atherosclerosis
      (highRiskFeatureCount >= 2) ||
      (p.ldl && p.ldl >= 190) ||
      (p.hasFH) // FH implies severe hypercholesterolemia
    ) {
      category = 'Very High Risk';
      target = '< 50 mg/dL';
      targetVal = 50;
      targetNonHDL = '< 80 mg/dL';
      if (p.hasDiabetes && p.hasTargetOrganDamage) rationale.push('Diabetes with Target Organ Damage.');
      if (p.hasDiabetes && majorRFCount >= 2) rationale.push('Diabetes with ≥2 Major Risk Factors.');
      if (p.cacScore && p.cacScore >= 100) rationale.push('CAC Score ≥ 100.');
      if (highRiskFeatureCount >= 2) rationale.push(`Multiple (${highRiskFeatureCount}) High-Risk Features present: ${highRiskFeatures.join(', ')}.`);
      if (p.hasCarotidPlaque || p.abiAbnormal) rationale.push('Evidence of Subclinical Atherosclerosis (Plaque/ABI).');
      if (p.ldl && p.ldl >= 190) rationale.push('Severe Hypercholesterolemia (LDL ≥ 190).');
    }
    // HIGH RISK GROUP
    else if (
      (highRiskFeatureCount >= 1) ||
      (p.hasDiabetes) // Diabetes without severe features
    ) {
      category = 'High Risk';
      target = '< 70 mg/dL';
      targetVal = 70;
      targetNonHDL = '< 100 mg/dL';
      if (highRiskFeatureCount >= 1) rationale.push(`Presence of High-Risk Feature: ${highRiskFeatures.join(', ')}.`);
      if (p.hasDiabetes) rationale.push('Diabetes Mellitus present.');
    }
    // MODERATE RISK GROUP
    else if (majorRFCount >= 2) {
      category = 'Moderate Risk';
      target = '< 100 mg/dL';
      targetVal = 100;
      targetNonHDL = '< 130 mg/dL';
      rationale.push(`Patient has ${majorRFCount} Major ASCVD Risk Factors.`);
    }
    // LOW RISK GROUP
    else {
      category = 'Low Risk';
      target = '< 100 mg/dL';
      targetVal = 100;
      targetNonHDL = '< 130 mg/dL';
      rationale.push('0-1 Major ASCVD Risk Factors.');
    }

    // --- Risk Modifiers (Informational) ---
    // Lp(a) 20-49, Air Pollution, HIV, Polygenic, Inflammatory, Female factors, TG, hsCRP, Waist, IFG
    const modifiers: string[] = [];
    if (p.lpa && p.lpa >= 20 && p.lpa < 50) modifiers.push('Lp(a) 20-49 mg/dL');
    if (p.airPollutionExposure) modifiers.push('Air Pollution Exposure');
    if (p.hasHIV) modifiers.push('HIV Infection');
    if (p.highPolygenicRiskScore) modifiers.push('High Polygenic Risk Score');
    if (p.hasChronicInflammatory) modifiers.push('Chronic Inflammatory Disease');
    if (p.sex === 'Female' && (p.hasPrematureMenopause || p.hasHistoryPreeclampsia || p.hasPCOS || p.hasGestationalDiabetes)) modifiers.push('Female-Specific Risk Factors');
    if (p.tg && (p.tg > 150)) modifiers.push('Elevated Triglycerides');
    if (p.hsCRP && p.hsCRP > 2) modifiers.push('Elevated hsCRP (>2 mg/L)');
    if (p.waistCircumference && ((p.sex === 'Male' && p.waistCircumference > 90) || (p.sex === 'Female' && p.waistCircumference > 80))) modifiers.push('Increased Waist Circumference');
    if (p.fastingGlucose && p.fastingGlucose >= 100 && p.fastingGlucose <= 125) modifiers.push('Impaired Fasting Glucose');

    if (modifiers.length > 0) {
      rationale.push(`**Risk Modifiers Present:** ${modifiers.join(', ')}. Consider intensifying therapy or reclassifying to higher risk if borderline.`);
    }

    // Strategies
    strategy.push('Lifestyle modification: Diet & Exercise.');
    if (targetVal <= 30) {
        strategy.push('High-intensity Statin + Ezetimibe upfront.');
        strategy.push('Add PCSK9 inhibitor / Bempedoic Acid early if not at goal.');
    } else if (targetVal <= 50) {
        strategy.push('High-intensity Statin immediately.');
        strategy.push('Add Ezetimibe if LDL-C > 50 mg/dL.');
    } else if (targetVal <= 70) {
        strategy.push('Moderate to High-intensity Statin.');
    }

    return {
      name: 'Lipid Association of India (LAI) 2023',
      riskCategory: category,
      targetLDL: target,
      targetLDLValue: targetVal,
      targetNonHDL: targetNonHDL,
      strategy: strategy,
      rationale: rationale
    };
  }

  evaluateAHA(p: PatientProfile): GuidelineOutput {
    let category = 'Low Risk';
    let target = 'N/A';
    let targetVal = 130;
    const rationale: string[] = [];
    const strategy: string[] = [];

    // Secondary Prevention
    if (p.hasASCVD) {
      if (
        p.hasRecurrentEvents || 
        (p.hasASCVD && (p.hasDiabetes || p.hasFH || p.isSmoker || p.hasHypertension || (p.ckdStage !== 'None' && p.ckdStage !== '1' && p.ckdStage !== '2')))
      ) {
        category = 'Very High Risk (Secondary Prevention)';
        target = 'Threshold < 70 mg/dL';
        targetVal = 70;
        rationale.push('History of multiple major ASCVD events or 1 major event + multiple high-risk conditions.');
        strategy.push('High-Intensity Statin.');
        strategy.push('If LDL-C ≥ 70 mg/dL on max statin, add Ezetimibe.');
      } else {
        category = 'High Risk (Secondary Prevention)';
        target = 'Reduce LDL-C by ≥50%';
        targetVal = 70; 
        rationale.push('Stable clinical ASCVD.');
        strategy.push('High-Intensity Statin.');
      }
    } else {
      // Primary Prevention
      if (p.ldl && p.ldl >= 190) {
        category = 'Severe Hypercholesterolemia';
        target = 'Reduce LDL-C by ≥50% (Goal < 100)';
        targetVal = 100;
        rationale.push('LDL-C ≥ 190 mg/dL indicates high lifetime risk.');
        strategy.push('High-Intensity Statin.');
      } else if (p.hasDiabetes && (p.age && p.age >= 40 && p.age <= 75)) {
        category = 'Diabetes (Primary Prevention)';
        target = 'Reduce LDL-C by ≥50%';
        targetVal = 100;
        rationale.push('Diabetes is a risk enhancer.');
        strategy.push('Moderate-Intensity Statin (High-intensity if risk enhancers present).');
      } else {
        // Risk Score Based (AHA uses pooled cohort ASCVD Risk Score)
        const risk = p.ascvdRiskScore || 0;
        if (risk >= 20) {
          category = 'High Risk';
          rationale.push('10-year ASCVD Risk ≥ 20%.');
          strategy.push('High-Intensity Statin.');
        } else if (risk >= 7.5) {
          category = 'Intermediate Risk';
          rationale.push('10-year ASCVD Risk 7.5% - 19.9%.');
          strategy.push('Moderate-Intensity Statin favored.');
          if(p.cacScore && p.cacScore > 0) strategy.push('CAC score confirms risk.');
        } else if (risk >= 5) {
          category = 'Borderline Risk';
          rationale.push('10-year ASCVD Risk 5% - 7.4%.');
          strategy.push('Discuss Statin if risk enhancers present.');
        } else {
          category = 'Low Risk';
          rationale.push('10-year ASCVD Risk < 5%.');
          strategy.push('Lifestyle modification.');
        }
      }
    }
    
    // Risk Enhancers
    const enhancers = [];
    if (p.southAsianAncestry) enhancers.push('South Asian Ancestry');
    if (p.hasMetabolicSyndrome) enhancers.push('Metabolic Syndrome');
    if (p.hasCKD) enhancers.push('CKD');
    if (p.hasChronicInflammatory) enhancers.push('Chronic Inflammatory Condition');
    if (p.hasHistoryPreeclampsia || p.hasPrematureMenopause) enhancers.push('History of Preeclampsia/Premature Menopause');
    if (p.lpa && p.lpa >= 50) enhancers.push('Elevated Lp(a)');
    if (p.apob && p.apob >= 130) enhancers.push('Elevated ApoB');
    if (p.hsCRP && p.hsCRP >= 2) enhancers.push('Elevated hsCRP');
    
    if (!p.hasASCVD && enhancers.length > 0) {
      rationale.push(`Risk Enhancers present: ${enhancers.join(', ')}. Favor statin initiation in intermediate/borderline risk.`);
    }

    return {
      name: 'AHA/ACC 2018 Guidelines',
      riskCategory: category,
      targetLDL: target,
      targetLDLValue: targetVal,
      strategy: strategy,
      rationale: rationale
    };
  }

  evaluateESC(p: PatientProfile): GuidelineOutput {
    let category = 'Low Risk';
    let target = '< 116 mg/dL';
    let targetVal = 116;
    const rationale: string[] = [];
    const strategy: string[] = [];

    // Very High Risk
    if (
      p.hasASCVD ||
      (p.hasDiabetes && p.hasTargetOrganDamage) ||
      (p.hasDiabetes && p.diabetesDuration && p.diabetesDuration >= 20) ||
      (p.ckdStage === '4' || p.ckdStage === '5') ||
      (p.score2 && p.score2 >= 10) || // Simplification: SCORE2 charts vary by age, but >10 is widely high
      (p.hasFH && (p.hasASCVD || p.isSmoker || p.hasHypertension))
    ) {
      category = 'Very High Risk';
      target = '< 55 mg/dL & ≥50% reduction';
      targetVal = 55;
      rationale.push('Documented ASCVD, Diabetes with organ damage/long duration, Severe CKD, or SCORE2 Very High.');
      
      if (p.hasRecurrentEvents) {
        target = '< 40 mg/dL (Considered)';
        targetVal = 40;
        rationale.push('Recurrent events within 2 years -> Consider lower target < 40 mg/dL.');
      }
    } 
    // High Risk
    else if (
      (p.ldl && p.ldl >= 190) ||
      (p.tc && p.tc >= 310) ||
      (p.hasHypertension && p.isSmoker && p.systolicBP && p.systolicBP >= 180) || // Marked elevation
      (p.hasFH) ||
      (p.hasDiabetes && p.diabetesDuration && p.diabetesDuration >= 10) ||
      (p.ckdStage === '3b' || p.ckdStage === '3a') || // Moderate CKD
      (p.score2 && p.score2 >= 5 && p.score2 < 10)
    ) {
      category = 'High Risk';
      target = '< 70 mg/dL & ≥50% reduction';
      targetVal = 70;
      rationale.push('Markedly elevated risk factor, FH, Diabetes >10y, Moderate CKD, or SCORE2 High.');
    }
    // Moderate Risk
    else if (
      (p.hasDiabetes) || // Young patients with diabetes < 10y duration
      (p.score2 && p.score2 >= 1 && p.score2 < 5)
    ) {
      category = 'Moderate Risk';
      target = '< 100 mg/dL';
      targetVal = 100;
      rationale.push('Young patients with diabetes (<10y duration), or SCORE2 Moderate.');
    } else {
      category = 'Low Risk';
      target = '< 116 mg/dL';
      rationale.push('SCORE2 < 1%.');
    }

    strategy.push('Lifestyle interventions.');
    if (targetVal <= 55) {
      strategy.push('High-intensity statin to highest tolerated dose.');
      strategy.push('Combination with Ezetimibe if goal not reached.');
    }

    return {
      name: 'ESC/EAS 2019/2025 Guidelines',
      riskCategory: category,
      targetLDL: target,
      targetLDLValue: targetVal,
      strategy: strategy,
      rationale: rationale
    };
  }
}
