
const MyButton = ({onMash, children}) => {
    const handleClick = (e) =>{
        e.stopPropagation()
        onMash()
    }
    return (
        <div onClick={handleClick}>
            {children}
        </div>
    );
};

export default MyButton;