import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-feature-beta',
  template: `
    <section class="rss-card" style="border-left: 4px solid var(--rss-emerald)">
      <span class="rss-badge rss-badge-success">canMatch = true &bull; Versão Beta v2</span>
      <h3 class="rss-card-title">
        Componente <code>FeatureBeta</code> carregado em <code>/guards/feature</code>
      </h3>
      <p class="rss-card-subtitle">
        A feature flag está <strong>ativa</strong>. O <code>featureFlagGuard</code> retornou
        <code>true</code> e o Router carregou o chunk lazy de <code>FeatureBeta</code> sem alterar a
        URL! Desative a flag no painel acima e clique em "Testar canMatch" para ver a versão estável
        na mesma URL.
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureBeta {}
