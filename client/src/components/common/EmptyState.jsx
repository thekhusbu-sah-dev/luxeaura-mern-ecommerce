import { Link } from 'react-router-dom';
import Button from './Button';

const EmptyState = ({
  icon = 'fa-solid fa-bag-shopping',
  title = 'Nothing here yet',
  description = 'Explore our curated luxury collections to get started.',
  actionLabel = 'Explore Shop',
  actionTo = '/shop',
  onAction,
}) => (
  <div className="empty-state">
    <i className={icon} aria-hidden="true" />
    <h3>{title}</h3>
    <p>{description}</p>
    {onAction ? (
      <Button variant="primary" onClick={onAction}>
        {actionLabel}
      </Button>
    ) : actionTo ? (
      <Link to={actionTo}>
        <Button variant="primary">{actionLabel}</Button>
      </Link>
    ) : null}
  </div>
);

export default EmptyState;
