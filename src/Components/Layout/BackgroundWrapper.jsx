const BackgroundWrapper  = ({children}) => {
    return (
        <div className="background-wrapper bg-[#030712] min-h-screen w-full flex items-center justify-center">
            {children}
        </div>
    )
}

export default BackgroundWrapper;