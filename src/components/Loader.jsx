export default function Loader() {
  return (
    <div className="loader-screen">
      <div className="road">
        <div className="car">
          <span className="wheel left"></span>
          <span className="wheel right"></span>
        </div>
      </div>
      <p className="loader-text">Loading...</p>
    </div>
  );
}
