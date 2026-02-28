import React from 'react'

const Footer = () => {
    return (
        <div className={"c-space pt-7 pb-3 border-5 border-black-300 flex justify-center items-center flex-wrap gap-5"}>
            <div className={"text-white-500 mr-auto"}>
            </div>
            <div className={"flex gap-3 absolute left-1/2 transform -translate-x-1/2"}>
                <div className={"social-icon"}>
                    <a className={'block flex justify-center items-center'} href={"https://github.com/choimyungbin"} target="_blank" rel="noopener noreferrer">
                        <img src={"/assets/github.svg"} alt={"github"} className={"w-1/2 h-1/2"}/>
                    </a>
                </div>
                <div className={"social-icon"}>
                    <a className={'block flex justify-center items-center'} href={"https://www.linkedin.com/in/choimyoungbin/"} target="_blank" rel="noopener noreferrer">
                    <img src={"/assets/linkedin.png"} alt={"linkedin"} className={"w-1/2 h-1/2"}/>
                    </a>
                </div>
            </div>
            <p className={"text-white-500 ml-auto"}>Made with ❤️ by Jessica</p>
        </div>
    )
}
export default Footer
