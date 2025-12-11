import Card from "./card"

const Herotext = () => {
  return (
    <div className="flex-1 w-full flex px-20 gap-10 py-10  ">
      <div className='w-1/4 h-full '>
      <h1 className=" text-5xl font-bold tracking-widest py-10" >Prospective <br /> <span> customer 
        </span> <br />segmentation</h1>
        <p className='mt-8'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus, modi saepe! Dignissimos molestiae mollitia obcaecati dolor magnam aliquid, quisquam deserunt!
        </p>
  <i className="ri-arrow-right-up-line text-5xl mt-42 inline-block"></i>

      </div>
      <div className="gap-14  overflow-x-auto no-scrollbar ">

      </div>
   <Card image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0" title=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, temporibus!" badge="selected"/>
      <Card image="https://images.unsplash.com/photo-1665436035665-d7dad9086ee2?q=80&w=759&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" title=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, temporibus!" badge="selected"/>
        <Card image="https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" title=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, temporibus!" badge=" rejected"/>
        <Card image="https://images.unsplash.com/photo-1665436035665-d7dad9086ee2?q=80&w=759&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" title=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, temporibus!" badge="selected"/>
        <Card image="https://images.unsplash.com/photo-1665436035665-d7dad9086ee2?q=80&w=759&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" title=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, temporibus!" badge="selected"/>
</div>
        




      
  )
}

export default Herotext
