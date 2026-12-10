export class UI {
  static escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  static showAlert(message, type = "info") {
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
      <div class="alert-content">
        <span>${this.escape(message)}</span>
        <button class="alert-close">&times;</button>
      </div>
    `;
    
    document.body.appendChild(alertDiv);
    
    const closeBtn = alertDiv.querySelector(".alert-close");
    closeBtn.addEventListener("click", () => {
      alertDiv.remove();
    });
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 4000);
  }

  static showLoading() {
    const loader = document.createElement("div");
    loader.className = "loader";
    loader.id = "app-loader";
    loader.innerHTML = `
      <div class="spinner"></div>
      <p>Loading...</p>
    `;
    document.body.appendChild(loader);
  }

  static hideLoading() {
    const loader = document.getElementById("app-loader");
    if (loader) {
      loader.remove();
    }
  }

  static showSuccess(message) {
    this.showAlert(message, "success");
  }

  static showError(message) {
    this.showAlert(message, "error");
  }

  static showWarning(message) {
    this.showAlert(message, "warning");
  }
}
