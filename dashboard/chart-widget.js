class ChartWidget {
  constructor(id, title, data) {
    this.id = id;
    this.title = title;
    this.data = data;
    this.type = 'line';
  }

  setType(type) {
    const allowed = ['line', 'bar', 'pie', 'donut'];
    if (!allowed.includes(type)) throw new Error(Unsupported chart type: );
    this.type = type;
    return this;
  }

  render() {
    return <div class="widget" id=""><h3></h3></div>;
  }
}

module.exports = ChartWidget;
