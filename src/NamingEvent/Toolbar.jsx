export default function Toolbar() {
    const handlePlaying = () =>{
        console.log("playing....");
    }
    const handleUploading = (e) =>{
        console.dir(e);
        e.stopPropagation()
        console.log("Uploading....");
    }
    const handleToolbar = () =>{
        console.log("toolbar propagation....");
    }
    
  return (
    <div className="Toolbar" onClick={handleToolbar}>
      <button onClick={handlePlaying}>
        Play Movie
      </button>
      <button onClick={handleUploading}>
        Upload Image
      </button>
    </div>
  );
}