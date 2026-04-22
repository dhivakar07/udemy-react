import c1 from "../assets/images/c1-img.jpg";
import c2 from "../assets/images/c2-img.jpg";
import c3 from "../assets/images/c3-img.jpg";
import c4 from "../assets/images/c4-img.jpg";
function Recommended() {
  return (
    // Recommended
    <div class="recommended">
      <h1 class="recommended__title">
        Skills to transform your career and life
      </h1>
      <p>
        From critical skills to technical topics, Udemy supports your
        professional development.
      </p>
      <div class="recommended__container">
        <div class="course-card">
          <img src={c1} alt="" />
          <h3>2026 Python Data visaulisation MasterClass</h3>
          <p>Col Steele</p>
          <p>4.5⭐⭐⭐⭐</p>
          <p>
            ₹549 <del>₹3289</del>
          </p>
        </div>
        <div class="course-card">
          <img src={c2} alt="" />
          <h3>2026 Basic to Advance Java Script MasterClass</h3>
          <p>Col Steele</p>
          <p>5.0⭐⭐⭐⭐⭐</p>
          <p>
            ₹669 <del>₹3289</del>
          </p>
        </div>
        <div class="course-card">
          <img src={c3} alt="" />
          <h3>2026 Basic to Advance React MasterClass</h3>
          <p>Col Steele</p>
          <p>3.9⭐⭐⭐</p>
          <p>
            ₹669 <del>₹2799</del>
          </p>
        </div>
        <div class="course-card">
          <img src={c4} alt="" />
          <h3>2026 Basic to Advance MYSQL MasterClass</h3>
          <p>Col Steele</p>
          <p>4.9 ⭐⭐⭐⭐</p>
          <p>
            ₹559 <del>₹799</del>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Recommended;
