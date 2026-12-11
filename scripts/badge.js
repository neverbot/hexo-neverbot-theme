hexo.extend.tag.register(
  'badge',
  function (args) {
    const [color, content] = args;
    const safeColor = String(color).replace(/[^#\w(),.%\s-]/g, '');

    return '<span class="badge" style="background-color:' + safeColor + '">' + content + '</span>';
  },
  { ends: false, async: false },
);
