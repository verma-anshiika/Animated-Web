import React from 'react'
import Video from '../components/home/Video'
import HomebottomText from '../components/home/HomebottomText'
import HomeHeroText from '../components/home/HomeHeroText'

const Home = () => {
return (
<div>
    <div className='h-screen w-screen fixed'>
        <Video/>
    </div>

    <div className='h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between'>
        <HomeHeroText/>
        <HomebottomText/>

    </div>
    
</div>
)
}

export default Home