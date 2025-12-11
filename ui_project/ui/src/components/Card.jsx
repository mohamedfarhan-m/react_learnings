const Card = (props) => {
  return (
     <div className="relative h-140 w-1/5 rounded-3xl shrink-0 overflow-hidden ">
  <img
    src={props.image}
    alt=""
    className="w-full h-full object-cover"
  />

  <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-end p-4 text-white">
    <h3 className="text-xl">{props.title}</h3>

<h3 className="self-start inline-block bg-blue-700 text-white px-10 text-xl py-2 rounded-full mt-3">{props.badge}</h3>


  </div>
</div>
  )
}

export default Card
