import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, CodeSnippet],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  protected readonly attemptedUrl = inject(Router).url;

  protected readonly wildcardSnippet = `// A rota wildcard ('**') DEVE ser sempre a última do array de rotas!
// O Angular avalia rotas na ordem declarada (first-match wins).
{
  path: '**',
  title: '404 • Rota não encontrada',
  loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
}`;
}
