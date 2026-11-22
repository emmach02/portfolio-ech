import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

export interface QuickCommand {
  id: string;
  cmd: string;
  desc: string;
  hidden?: boolean;
}

const LS_HIDDEN_PATTERN = /^ls\s+-[a-z]*a[a-z]*$/i;

@Component({
  selector: 'app-command-palette-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './command-palette-modal.html',
})
export class CommandPaletteModalComponent {
  readonly commands = input.required<QuickCommand[]>();
  readonly closeModal = output<void>();
  readonly selectCommand = output<QuickCommand>();

  readonly query = signal('');
  private readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('cmdInput');

  readonly filteredCommands = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (LS_HIDDEN_PATTERN.test(q)) {
      return this.commands().filter((item) => item.hidden);
    }

    return this.commands().filter(
      (item) =>
        !item.hidden &&
        (!q || item.cmd.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)),
    );
  });

  constructor() {
    afterNextRender(() => {
      setTimeout(() => this.inputRef()?.nativeElement.focus(), 20);
    });
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.query.set(target.value);
  }

  onEnter(): void {
    const first = this.filteredCommands()[0];
    if (first) {
      this.selectCommand.emit(first);
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }
}
