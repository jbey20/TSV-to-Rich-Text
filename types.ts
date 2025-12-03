export interface CellData {
  text: string;
  html: string;
  isLink?: boolean;
}

export interface RowData {
  id: string;
  cells: CellData[];
}

export interface ColumnMapping {
  titleIndex: number;
  metaIndex: number;
  descriptionIndex: number;
}
