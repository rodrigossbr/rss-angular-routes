import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

interface ModuleCard {
  readonly title: string;
  readonly badge: string;
  readonly route: string;
  readonly description: string;
}

@Component({
  selector: 'app-overview',
  imports: [NgOptimizedImage, RouterLink, CodeSnippet],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  private readonly router = inject(Router);

  protected readonly modules: readonly ModuleCard[] = [
    {
      title: 'Navegação & Lazy Loading',
      badge: 'loadComponent / loadChildren',
      route: '/navigation',
      description:
        'Compare routerLink, Router.navigate, queryParamsHandling (merge/preserve), replaceUrl e carregamento sob demanda sem NgModules.',
    },
    {
      title: 'Parâmetros & Input Binding',
      badge: 'withComponentInputBinding',
      route: '/params/1',
      description:
        'Veja lado a lado Signal input() recebendo :id, ?queryParams e data versus ActivatedRoute reativo, além de herança de parâmetros em rotas filhas.',
    },
    {
      title: 'Guards Funcionais',
      badge: 'canActivate • canDeactivate • canMatch',
      route: '/guards',
      description:
        'Sandbox interativo testando bloqueio de acesso, proteção de formulários não salvos e troca dinâmica de componente na mesma URL via canMatch.',
    },
    {
      title: 'Resolvers & TitleStrategy',
      badge: 'ResolveFn + TitleStrategy',
      route: '/resolvers/1',
      description:
        'Pré-carregamento assíncrono de dados com barra de progresso global no Router e atualização automática de document.title.',
    },
    {
      title: 'Auxiliary / Named Outlets',
      badge: '(inspector:telemetry)',
      route: '/overview',
      description:
        'Abra e feche o inspetor de eventos do Router diretamente pela URL sem perder ou recarregar a rota principal.',
    },
    {
      title: 'Rota Wildcard 404',
      badge: "path: '**'",
      route: '/pagina-que-nao-existe',
      description:
        'Captura segura de URLs inválidas com preservação da rota tentada e fallback SPA configurado para GitHub Pages (404.html).',
    },
  ];

  protected readonly bootstrapSnippet = `provideRouter(
  routes,
  withComponentInputBinding(),               // Vincula :params, ?query, data e resolve a input() Signals
  withViewTransitions(),                     // Transições suaves nativas via View Transitions API
  withInMemoryScrolling({
    scrollPositionRestoration: 'enabled',    // Restaura scroll ao voltar no histórico
    anchorScrolling: 'enabled',              // Suporte nativo a #fragmentos
  }),
  withRouterConfig({
    paramsInheritanceStrategy: 'always',     // Rotas filhas herdam :params dos pais
  }),
  withPreloading(PreloadAllModules),         // Pré-carrega chunks lazy em segundo plano
)`;

  protected async openTelemetryOutlet(): Promise<void> {
    await this.router.navigate([{ outlets: { inspector: 'telemetry' } }]);
  }
}
