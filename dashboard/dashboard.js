class Dashboard {
  constructor() {
    this.widgets = [];
    this.theme = 'light';
  }

  addWidget(widget) {
    this.widgets.push(widget);
    this.render();
  }

  removeWidget(id) {
    this.widgets = this.widgets.filter(w => w.id !== id);
    this.render();
  }

  render() {
    console.log(Rendering dashboard with  widget(s));
  }
}

module.exports = Dashboard;
