import nkkkk1 from "./nkkkk-1.png";
import rectangle from "./rectangle.svg";
import * as classes from "./style.module.css";
import textOnAPath from "./text-on-a-path.svg";

export const AndroidCompact = () => {
  return (
    <div className={classes.container}>
      <img className={classes.backgroundImage} alt="Nkkkk" src={nkkkk1} />

      <img
        className={classes.textOnPath}
        alt="Text on a path"
        src={textOnAPath}
      />

      <div className={classes.title}>FIFA WORLD CUP 2026</div>

      <img className={classes.rectangleImage} alt="Rectangle" src={rectangle} />

      <div className={classes.signupBackground} />

      <div className={classes.loginText}>LOGIN</div>

      <div className={classes.signupText}>SIGN UP</div>
    </div>
  );
};
