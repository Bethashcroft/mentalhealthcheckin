import resources from "../data/resources";

function ResourceLinks() {
  return (
    <div className="resource-links">
      <h2>Support Resources</h2>
      <p className="resource-intro">
        If you're struggling, you don't have to face it alone. These services
        are free and confidential.
      </p>
      <ul className="resource-list">
        {resources.map((resource) => (
          <li key={resource.name} className="resource-card">
            <a href={resource.url} target="_blank" rel="noopener noreferrer">
              <h3>{resource.name}</h3>
              <p>{resource.description}</p>
            </a>
            {resource.phone && (
              <a
                href={`tel:${resource.phone.replace(/\s/g, "")}`}
                className="resource-phone"
              >
                📞 {resource.phone}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResourceLinks;
