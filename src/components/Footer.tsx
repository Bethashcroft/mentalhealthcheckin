function Footer() {
  return (
    <footer className="footer">
      <p>
        Your data is stored locally on your device. Nothing is shared or
        uploaded.
      </p>
      <p className="footer-copyright">
        Built with 💙{" "}
        <a href="https://www.bethashcroft.com" target="_blank">
          by Beth
        </a>{" "}
        · {new Date().getFullYear()}
      </p>
    </footer>
  );
}

export default Footer;
