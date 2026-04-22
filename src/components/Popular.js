import c1 from "../assets/images/c1-img.jpg";
import c2 from "../assets/images/c2-img.jpg";
import c3 from "../assets/images/c3-img.jpg";
import c4 from "../assets/images/c4-img.jpg";
import c5 from "../assets/images/c5-img.jpeg";
import c6 from "../assets/images/c6-img.jpeg";
import c7 from "../assets/images/c7-img.jpeg";
import c8 from "../assets/images/c8-img.jpeg";

function Popular() {
  return (
    //Popular Section
    <div class="popular">
      <h1 class="popular__title">Ready to reimagine your career?</h1>
      <p class="popular__subtitle">
        Get the skills and real-world experience employers want with Career
        Accelerators.
      </p>
      <div class="popular__container">
        <div class="course-card">
          <img src={c8} alt="" />
          <h3>2026 HTML Full Course MasterClass</h3>
          <p>Col Steele</p>
          <p>3.5⭐⭐⭐</p>
          <p>
            ₹249 <del>₹1289</del>
          </p>
        </div>
        <div class="course-card">
          <img src={c5} alt="" />
          <h3>2026 Java Programming MasterClass</h3>
          <p>Col Steele</p>
          <p>5.0⭐⭐⭐⭐⭐</p>
          <p>
            ₹799 <del>₹3289</del>
          </p>
        </div>
        <div class="course-card">
          <img src={c6} alt="" />
          <h3>2026 CSS Zero to Hero MasterClass</h3>
          <p>Col Steele</p>
          <p>3.8⭐⭐⭐</p>
          <p>
            ₹249 <del>₹1289</del>
          </p>
        </div>
        <div class="course-card">
          <img src={c7} alt="" />
          <h3>2026 Tailwind Full Course MasterClass</h3>
          <p>Col Steele</p>
          <p>4.5⭐⭐⭐⭐</p>
          <p>
            ₹349 <del>₹1289</del>
          </p>
        </div>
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
export default Popular;
