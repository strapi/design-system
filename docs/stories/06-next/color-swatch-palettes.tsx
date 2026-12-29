type PaletteColor = { value: string; name: string; color: string; token: string };

const DEFAULT_PALETTE: PaletteColor[] = [
  { value: 'slate', name: 'Slate', color: '#475569', token: 'slate-600' },
  { value: 'orange', name: 'Orange', color: '#c2410c', token: 'orange-700' },
  { value: 'amber', name: 'Amber', color: '#b45309', token: 'amber-700' },
  { value: 'yellow', name: 'Yellow', color: '#a16207', token: 'yellow-700' },
  { value: 'lime', name: 'Lime', color: '#4d7c0f', token: 'lime-700' },
  { value: 'green', name: 'Green', color: '#15803d', token: 'green-700' },
  { value: 'emerald', name: 'Emerald', color: '#047857', token: 'emerald-700' },
  { value: 'teal', name: 'Teal', color: '#0f766e', token: 'teal-700' },
  { value: 'cyan', name: 'Cyan', color: '#0e7490', token: 'cyan-700' },
  { value: 'sky', name: 'Sky', color: '#0369a1', token: 'sky-700' },
  { value: 'blue', name: 'Blue', color: '#2563eb', token: 'blue-600' },
  { value: 'violet', name: 'Violet', color: '#7c3aed', token: 'violet-600' },
  { value: 'purple', name: 'Purple', color: '#9333ea', token: 'purple-600' },
  { value: 'fuchsia', name: 'Fuchsia', color: '#a21caf', token: 'fuchsia-700' },
  { value: 'pink', name: 'Pink', color: '#be185d', token: 'pink-700' },
  { value: 'rose', name: 'Rose', color: '#be123c', token: 'rose-700' },
];

// TODO v3: remove the deprecated review workflows palette, its story and its docs section
const REVIEW_WORKFLOWS_PALETTE: PaletteColor[] = [
  { value: 'primary600', name: 'Blue', color: '#4945ff', token: 'primary600' },
  { value: 'primary200', name: 'Lilac', color: '#d9d8ff', token: 'primary200' },
  { value: 'alternative600', name: 'Violet', color: '#9736e8', token: 'alternative600' },
  { value: 'alternative200', name: 'Lavender', color: '#e0c1f4', token: 'alternative200' },
  { value: 'success600', name: 'Green', color: '#328048', token: 'success600' },
  { value: 'success200', name: 'Pale Green', color: '#c6f0c2', token: 'success200' },
  { value: 'danger500', name: 'Cherry', color: '#ee5e52', token: 'danger500' },
  { value: 'danger200', name: 'Pink', color: '#f5c0b8', token: 'danger200' },
  { value: 'warning600', name: 'Orange', color: '#d9822f', token: 'warning600' },
  { value: 'warning200', name: 'Yellow', color: '#fae7b9', token: 'warning200' },
  { value: 'secondary600', name: 'Teal', color: '#0c75af', token: 'secondary600' },
  { value: 'secondary200', name: 'Baby Blue', color: '#b8e1ff', token: 'secondary200' },
  { value: 'neutral400', name: 'Gray', color: '#a5a5ba', token: 'neutral400' },
  { value: 'neutral0', name: 'White', color: '#ffffff', token: 'neutral0' },
];

type PaletteTableProps = {
  colors: PaletteColor[];
  tokenLabel: string;
};

const PaletteTable = ({ colors, tokenLabel }: PaletteTableProps) => (
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Hex</th>
        <th>{tokenLabel}</th>
      </tr>
    </thead>
    <tbody>
      {colors.map((item) => (
        <tr key={item.value}>
          <td>{item.name}</td>
          <td>
            <code>{item.color}</code>
          </td>
          <td>
            <code>{item.token}</code>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export { DEFAULT_PALETTE, REVIEW_WORKFLOWS_PALETTE, PaletteTable };
export type { PaletteColor };
