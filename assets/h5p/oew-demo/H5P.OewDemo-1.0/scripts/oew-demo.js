/* Self-made minimal H5P library for Open Educator Web (MIT). */
var H5P = H5P || {};
H5P.OewDemo = function (params, contentId) {
  this.params = params;
  this.contentId = contentId;
};
H5P.OewDemo.prototype.attach = function ($container) {
  var params = this.params;
  var root = $container[0] || $container;
  root.innerHTML = "";
  var wrap = document.createElement("div");
  wrap.style.cssText = "font-family:inherit;padding:1rem;line-height:1.7";
  var question = document.createElement("p");
  question.textContent = params.question;
  question.style.fontWeight = "600";
  wrap.appendChild(question);
  var feedback = document.createElement("p");
  feedback.setAttribute("role", "status");
  params.options.forEach(function (option, index) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.style.cssText =
      "display:block;width:100%;text-align:left;margin:.4rem 0;padding:.6rem .8rem;" +
      "background:transparent;border:1px solid currentColor;border-radius:.4rem;cursor:pointer;font:inherit";
    button.addEventListener("click", function () {
      feedback.textContent =
        index === params.answerIndex ? params.feedbackRight : params.feedbackWrong;
    });
    wrap.appendChild(button);
  });
  wrap.appendChild(feedback);
  root.appendChild(wrap);
};
