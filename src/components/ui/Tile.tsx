import styles from './Tile.module.css';

/**
 * Class names for a tile. Exported as a helper (instead of only a <Tile>
 * component) because tiles are rendered as different elements: a <div>,
 * a link, or a button for the project cards.
 *
 * @example <div className={tileClass({ className: styles.intro })}>
 */
export function tileClass({
  highlight = false,
  className = '',
}: { highlight?: boolean; className?: string } = {}) {
  return [styles.tile, highlight && styles.highlight, className].filter(Boolean).join(' ');
}

type TileProps = React.HTMLAttributes<HTMLDivElement> & { highlight?: boolean };

/** A frosted card. Pass highlight for the deep-colored version. */
export default function Tile({ highlight, className, ...rest }: TileProps) {
  return <div className={tileClass({ highlight, className })} {...rest} />;
}
