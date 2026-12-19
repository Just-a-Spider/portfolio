import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Lang, TranslationSchema } from '../../i18n';

interface SpecRow {
  label: string;
  value: string;
  accent?: boolean;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  t = input.required<TranslationSchema>();
  currentLang = input.required<Lang>();
  profile = input.required<any>();

  viewProjects = output<void>();
  copyEmail = output<void>();

  readonly specTitle = computed(() =>
    this.currentLang() === 'es' ? 'FICHA.SISTEMA' : 'SYSTEM.SPEC'
  );

  readonly specRows = computed<SpecRow[]>(() => {
    const isEs = this.currentLang() === 'es';
    return [
      {
        label: isEs ? 'ROL' : 'ROLE',
        value: 'Full-Stack & Systems',
        accent: true
      },
      {
        label: 'STACK',
        value: 'Angular · Django · FastAPI · Rust'
      },
      {
        label: isEs ? 'ENFOQUE' : 'FOCUS',
        value: isEs ? 'AI / RAG · Cloud · Sistemas' : 'AI / RAG · Cloud · Low-Level'
      },
      {
        label: isEs ? 'ZONA' : 'TIMEZONE',
        value: 'UTC-5 · Huánuco, Perú'
      },
      {
        label: isEs ? 'IDIOMAS' : 'LANGUAGES',
        value: isEs ? 'ES (Nativo) · EN (Profesional)' : 'ES (Native) · EN (Professional)'
      }
    ];
  });

  getResumeLink(): string {
    return this.currentLang() === 'es' ? this.profile().cvEs : this.profile().cvEn;
  }
}
