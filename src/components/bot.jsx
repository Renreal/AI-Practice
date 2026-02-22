import { DotLottieReact } from "@lottiefiles/dotlottie-react";
function Bot() {
  return (
    <div className="file-reader-container">
      <div className="lottie-container">
        <DotLottieReact
          src="/robot.lottie"
          loop
          autoplay
          className="lottie"
        />
      </div>
    </div>
  );
}
export default Bot;
 