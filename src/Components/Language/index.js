import './index.css'

const Language = props => {
  const {itemDetails} = props
  const {imageUrl, imageAltText} = itemDetails

  return (
    <div className="image-container">
      <img src={imageUrl} alt={imageAltText} className="image" />
    </div>
  )
}
export default Language
