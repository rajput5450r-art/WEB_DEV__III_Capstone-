import { Link } from "react-router-dom";

function QuickActions({ actions }) {
  return (
    <section className="quick-actions" aria-labelledby="quick-actions-title">
      <div className="quick-actions-heading">
        <div>
          <p className="eyebrow">SHORTCUTS</p>
          <h2 id="quick-actions-title">Quick actions</h2>
        </div>
        <p>Jump straight to what you need.</p>
      </div>

      <div className="quick-actions-grid">
        {actions.map((action) => {
          const content = (
            <>
              <span className="quick-action-icon" aria-hidden="true">
                {action.icon}
              </span>
              <span className="quick-action-copy">
                <strong>{action.label}</strong>
                <small>{action.description}</small>
              </span>
              {action.count !== undefined && (
                <span className="quick-action-count">{action.count}</span>
              )}
              <span className="quick-action-arrow" aria-hidden="true">
                &rarr;
              </span>
            </>
          );

          return action.to.startsWith("#") ? (
            <a className="quick-action" href={action.to} key={action.label}>
              {content}
            </a>
          ) : (
            <Link className="quick-action" to={action.to} key={action.label}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default QuickActions;
