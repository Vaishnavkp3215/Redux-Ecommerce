import React from "react";
import '../styles/Home.css'
function Home(){
    return(
        
    <body>
        <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js" integrity="sha384-I7E8VVD/ismYTF4hNIPjVp/Zjvgyol6VFvRkX/vR+Vc4jQkC+hVqc2pM8ODewa9r" crossorigin="anonymous"></script>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.6/dist/js/bootstrap.min.js" integrity="sha384-RuyvpeZCxMJCqVUGFI0Do1mQrods/hhxYlcVfGPOfQtPJh0JCw12tUAZ/Mv10S7D" crossorigin="anonymous"></script>
        <div className="Home">
            <h1>Shop New Trends</h1>
            <div className="poster">

  <div id="carouselExampleFade" className="carousel slide carousel-fade">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://wallpaperaccess.com/full/2489729.jpg" className="d-block w-100" alt="1"/>
    </div>
    <div className="carousel-item">
      <img src="https://cdn.dribbble.com/userupload/9356607/file/original-f3f058a49d0e6f7a967a39b52fe70bf0.png?resize=1600x1200" className="d-block w-100" alt="2.."/>
    </div>
    <div className="carousel-item">
      <img src="https://cdn.dribbble.com/userupload/9356607/file/original-f3f058a49d0e6f7a967a39b52fe70bf0.png?resize=1600x1200" className="d-block w-100" alt="3.."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>


            </div>
        </div>
    </body>
    );
}
export default Home;