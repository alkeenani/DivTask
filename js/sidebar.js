//? Pages live in the repo root, so resolve from the page (works under a
//? subpath like GitHub Pages /DivTask/ too, unlike "../components/...")
fetch("./components/sidebar.html")
  .then((res) => {
    if (!res.ok) throw new Error(`sidebar.html: ${res.status}`);
    return res.text();
  })
  .then((data) => {
    document.querySelector("#sidebar").innerHTML = data;
    const sidebar = document.querySelectorAll("#sidebar li a"),
      crruntPage = window.location.pathname.endsWith("/")
        ? `${window.location.pathname}index.html`
        : window.location.pathname;

    sidebar.forEach((link) => {
      if (link.pathname === crruntPage) {
        link.parentElement.classList.add("active");
      }
    });
  })
  .catch((erorr) => {
    console.log(erorr);
  });
