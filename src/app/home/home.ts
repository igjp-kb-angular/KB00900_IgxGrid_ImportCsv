import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

type ColumnDataType = 'string' | 'number' | 'date' | 'boolean';

interface CsvColumn {
  field: string;
  dataType: ColumnDataType;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal<Record<string, unknown>[]>([]);

  protected readonly columns: CsvColumn[] = [
    { field: 'string', dataType: 'string' },
    { field: 'number', dataType: 'number' },
    { field: 'date', dataType: 'date' },
    { field: 'boolean', dataType: 'boolean' },
  ];

  protected handleFiles(files: FileList | null): void {
    // https://developer.mozilla.org/ja/docs/Web/API/File/Using_files_from_web_applications
    if (!files || files.length !== 1) {
      alert('複数ファイルは読み込めません');
      return;
    }
    this.importCsv(files[0]);
  }

  private importCsv(file: File): void {
    const reader = new FileReader();
    // CSV -> 配列に変換して igx-grid にバインド
    reader.onload = () => {
      this.data.set(this.csvToArray(reader.result as string));
    };
    reader.onerror = () => {
      reader.abort();
    };
    reader.readAsText(file);
  }

  // CSVテキストを変換する方法は様々あり、以下の実装は一例にすぎず、完全なものではありません。
  // あらかじめご了承ください。
  private csvToArray(text: string): Record<string, unknown>[] {
    // 改行コードで行分割
    const rows = text.split(/\r\n|\n/);
    if (rows.length === 0) {
      return [];
    }

    // １行目はヘッダー行とみなして捨てる
    rows.shift();

    const data: Record<string, unknown>[] = [];
    for (const row of rows) {
      if (!row) {
        continue;
      }

      // タブコードでセル分割
      const cells = row.split('\t');

      const rowObj: Record<string, unknown> = {};
      for (const [index, cell] of cells.entries()) {
        const column = this.columns[index];
        let value: unknown;

        // データタイプに応じて簡易的な型変換を行う
        switch (column.dataType) {
          case 'number': {
            value = Number(cell);
            break;
          }
          case 'date': {
            value = new Date(cell);
            break;
          }
          case 'boolean': {
            value = cell.toLowerCase() === 'true';
            break;
          }
          default: {
            value = cell;
            break;
          }
        }
        rowObj[column.field] = value;
      }

      data.push(rowObj);
    }

    return data;
  }
}
