import './FeatureItem.scss';

export default function FeatureItem({ title = "", text = "", icon = "", alt = "" }) {
  return (
    <div className="feature-item">
      <img src={icon} alt={alt} className="feature-icon" />
      <h3 className="feature-item-title">{title}</h3>
      <p>{text}</p>
    </div>
  );
}
