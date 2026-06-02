function Button({ onSmash, children }) {
  return (
    <button onClick={onSmash}>
      {children}
    </button>
  );
}

export default function Naming() {
    const handlePlaying = () =>{
        console.log("playing....");
    }
    const handleUploading = () =>{
        console.log("Uploading....");
    }
  return (
    <div>
      <Button onSmash={handlePlaying}>
        Play Movie
      </Button>
      <Button onSmash={handleUploading}>
        Upload Image
      </Button>
    </div>
  );
}
