import MyButton from "./MyButton";

const MyToolbar = () => {
    const handlePlaying = () =>{
        console.log("playing....");
    }
    const handleUploading = () =>{
        console.log("Uploading....");
    }
    const handleToolbar = () =>{
        console.log("toolbar propagation....");
    }
  return (
    <div>
      <div className="Toolbar" onClick={handleToolbar}>
        <MyButton onMash={handlePlaying}>Play Movie</MyButton>
        <MyButton onMash={handleUploading}>Upload Image</MyButton>
      </div>
    </div>
  );
};

export default MyToolbar;
