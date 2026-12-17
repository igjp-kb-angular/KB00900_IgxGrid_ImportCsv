# IgxGrid に CSVファイルを読み込む

ファイル選択ダイアログで選んだ CSV ファイルを読み込んで、IgxGrid に表示するサンプルです。
IgxGrid 自体には CSV を読み込む機能がないため、`<input type="file">` で選んだファイルを `FileReader` で読み込み、配列データに変換して IgxGrid の `data` にバインドしています。

詳しい解説は、KB 記事「[IgxGrid に CSVファイルを読み込む](https://kb.jp.infragistics.com/?p=900)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): CSV ファイルを選ぶ `<input type="file">` と、`data` シグナルをバインドした IgxGrid を配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): `FileReader` で読み込んだ CSV のテキストを、`csvToArray` で列のデータ型に応じた配列データに変換し、`data` シグナルにセットしています。CSV はタブ区切りで、1 行目はヘッダー行として読み飛ばします。
- [sample.csv](sample.csv): 動作確認用の CSV ファイルです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
