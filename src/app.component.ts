
import { Component, signal, inject } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { RiskAssessmentService, PatientProfile, GuidelineOutput } from './services/risk-assessment.service';
import { LaiGuidelinesComponent } from './components/lai-guidelines.component';
import { AhaGuidelinesComponent } from './components/aha-guidelines.component';
import { EscGuidelinesComponent } from './components/esc-guidelines.component';

type ViewState = 'calculator' | 'lai' | 'aha' | 'esc';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    NgOptimizedImage,
    LaiGuidelinesComponent,
    AhaGuidelinesComponent,
    EscGuidelinesComponent
  ],
  templateUrl: './app.component.html',
  styles: [`
    :host { display: block; }
  `]
})
export class AppComponent {
  private fb = inject(FormBuilder);
  private riskService = inject(RiskAssessmentService);
  todayDate = new Date();

  // Navigation State
  currentView = signal<ViewState>('calculator');

  // Form State
  form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    age: [null, [Validators.required, Validators.min(0), Validators.max(120)]],
    sex: ['Male', Validators.required],
    
    // Vitals
    systolicBP: [null, [Validators.min(60), Validators.max(300)]],
    diastolicBP: [null, [Validators.min(30), Validators.max(200)]],
    waistCircumference: [null], // cm
    bmi: [null],

    // Clinical
    hasASCVD: [false],
    isRecentACS: [false],
    hasRecurrentEvents: [false],
    hasPolyvascularDisease: [false],
    // obstructiveASCVD removed as it is not in interface

    // Conditions
    hasDiabetes: [false],
    diabetesDuration: [null],
    hasTargetOrganDamage: [false],
    hasHypertension: [false],
    hasCKD: [false],
    ckdStage: ['None'],
    
    isSmoker: [false],
    smokingType: ['None'],
    cigarettesPerDay: [null],

    hasFH: [false],
    
    // New Conditions / Modifiers
    hasMetabolicSyndrome: [false],
    hasNAFLDFibrosis: [false],
    hasHIV: [false],
    hasChronicInflammatory: [false],
    hasPCOS: [false],
    hasHistoryPreeclampsia: [false],
    hasPrematureMenopause: [false],
    hasGestationalDiabetes: [false],
    familyHistoryPremature: [false],
    airPollutionExposure: [false],
    highPolygenicRiskScore: [false],
    southAsianAncestry: [false],

    // Lipids & Labs
    tc: [null],
    ldl: [null, Validators.required],
    hdl: [null],
    tg: [null],
    lpa: [null],
    apob: [null],
    hsCRP: [null],
    fastingGlucose: [null],

    // Imaging
    cacScore: [null],
    cacPercentileHigh: [false],
    hasCarotidPlaque: [false],
    abiAbnormal: [false],

    // Scores
    ascvdRiskScore: [null],
    score2: [null],
    qrisk3: [null]
  });

  // Results State
  results = signal<{ lai: GuidelineOutput, aha: GuidelineOutput, esc: GuidelineOutput } | null>(null);
  showResults = signal(false);

  // Helper signals for form visibility
  hasDiabetes = signal(false);
  hasCKD = signal(false);
  isSmoker = signal(false);
  hasASCVD = signal(false);

  constructor() {
    this.form.get('hasDiabetes')?.valueChanges.subscribe(val => this.hasDiabetes.set(val));
    this.form.get('hasCKD')?.valueChanges.subscribe(val => this.hasCKD.set(val));
    this.form.get('isSmoker')?.valueChanges.subscribe(val => this.isSmoker.set(val));
    this.form.get('hasASCVD')?.valueChanges.subscribe(val => this.hasASCVD.set(val));
  }

  analyzeRisk() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('Please fill in required fields (Name, Age, LDL-C).');
      return;
    }

    const formVal = this.form.value;
    const p: PatientProfile = {
      name: formVal.name,
      age: formVal.age,
      sex: formVal.sex,
      
      systolicBP: formVal.systolicBP,
      diastolicBP: formVal.diastolicBP,
      waistCircumference: formVal.waistCircumference,
      bmi: formVal.bmi,

      hasASCVD: formVal.hasASCVD,
      isRecentACS: formVal.isRecentACS,
      hasRecurrentEvents: formVal.hasRecurrentEvents,
      hasPolyvascularDisease: formVal.hasPolyvascularDisease,

      hasDiabetes: formVal.hasDiabetes,
      diabetesDuration: formVal.diabetesDuration,
      hasTargetOrganDamage: formVal.hasTargetOrganDamage,
      hasCKD: formVal.hasCKD,
      ckdStage: formVal.ckdStage,
      hasHypertension: formVal.hasHypertension,
      
      isSmoker: formVal.isSmoker,
      smokingType: formVal.smokingType,
      cigarettesPerDay: formVal.cigarettesPerDay,

      hasFH: formVal.hasFH,
      
      hasMetabolicSyndrome: formVal.hasMetabolicSyndrome,
      hasNAFLDFibrosis: formVal.hasNAFLDFibrosis,
      hasHIV: formVal.hasHIV,
      hasChronicInflammatory: formVal.hasChronicInflammatory,
      hasPCOS: formVal.hasPCOS,
      hasHistoryPreeclampsia: formVal.hasHistoryPreeclampsia,
      hasPrematureMenopause: formVal.hasPrematureMenopause,
      hasGestationalDiabetes: formVal.hasGestationalDiabetes,
      
      familyHistoryPremature: formVal.familyHistoryPremature,
      airPollutionExposure: formVal.airPollutionExposure,
      highPolygenicRiskScore: formVal.highPolygenicRiskScore,
      southAsianAncestry: formVal.southAsianAncestry,

      tc: formVal.tc,
      ldl: formVal.ldl,
      hdl: formVal.hdl,
      tg: formVal.tg,
      lpa: formVal.lpa,
      apob: formVal.apob,
      hsCRP: formVal.hsCRP,
      fastingGlucose: formVal.fastingGlucose,

      cacScore: formVal.cacScore,
      cacPercentileHigh: formVal.cacPercentileHigh,
      hasCarotidPlaque: formVal.hasCarotidPlaque,
      abiAbnormal: formVal.abiAbnormal,

      ascvdRiskScore: formVal.ascvdRiskScore,
      score2: formVal.score2,
      qrisk3: formVal.qrisk3
    };

    const laiResult = this.riskService.evaluateLAI(p);
    const ahaResult = this.riskService.evaluateAHA(p);
    const escResult = this.riskService.evaluateESC(p);

    this.results.set({
      lai: laiResult,
      aha: ahaResult,
      esc: escResult
    });
    this.showResults.set(true);
  }

  printReport() {
    window.print();
  }

  reset() {
    this.form.reset({
      sex: 'Male',
      ckdStage: 'None',
      smokingType: 'None'
    });
    this.showResults.set(false);
    this.results.set(null);
  }

  setView(view: ViewState) {
    this.currentView.set(view);
  }
}
