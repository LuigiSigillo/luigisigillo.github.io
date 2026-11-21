$(document).ready(function () {
  // add toggle functionality to abstract, award, bibtex, and video buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".video.hidden.open").toggleClass("open");
  });
  $("a.award").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".video.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
    $(this).parent().parent().find(".video.hidden.open").toggleClass("open");
  });
  $("a.video").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".video.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // toggle more-authors text with explicit state and interval cleanup
  $("span.more-authors").click(function () {
    var element = $(this);
    var prevInterval = element.data("intervalId");
    if (prevInterval) {
      clearInterval(prevInterval);
    }
    var isExpanded = element.attr("data-expanded") === "true";
    var nextExpanded = !isExpanded;
    var hideText = element.attr("data-more-authors-hide") || "";
    var showText = element.attr("data-more-authors-show") || "";
    var delay = parseInt(element.attr("data-animation-delay"), 10) || 10;
    var targetText = nextExpanded ? showText : hideText;

    element.attr("data-expanded", String(nextExpanded));
    element.attr("title", nextExpanded ? "click to hide extra authors" : "click to view " + hideText);

    var cursorPosition = 0;
    var textAdder = setInterval(function () {
      element.text(targetText.substring(0, cursorPosition + 1));
      if (++cursorPosition >= targetText.length) {
        clearInterval(textAdder);
        element.removeData("intervalId");
      }
    }, delay);
    element.data("intervalId", textAdder);
  });

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let theme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (theme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });
});
