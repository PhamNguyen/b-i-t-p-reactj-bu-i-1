export default function Item() {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className="card h-100">
        <div className="card-image">500 x 325</div>

        <div className="card-body text-center">
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Sapiente esse necessitatibus neque.
          </p>
        </div>

        <div className="card-footer text-center">
          <a href="#home" className="btn btn-primary btn-sm">
            Find Out More!
          </a>
        </div>
      </div>
    </div>
  );
}