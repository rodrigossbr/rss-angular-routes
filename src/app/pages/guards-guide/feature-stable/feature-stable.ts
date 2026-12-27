import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-feature-stable',
  template: `
    <section class="rss-card" style="border-left: 4px solid var(--rss-info)">
      <span class="rss-badge rss-badge-info">canMatch = false &bull; Versão Estável v1</span>
      <h3 class="rss-card-title">
        Componente <code>FeatureStable</code> carregado em <code>/guards/feature</code>
      </h3>
      <p class="rss-card-subtitle">
        A feature flag Beta está <strong>desativada</strong>. O <code>canMatch</code> ignorou a rota
        Beta (sem nem baixar o chunk!) e caiu automaticamente neste componente estável na mesma URL.
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureStable {}
