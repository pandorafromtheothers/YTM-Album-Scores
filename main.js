let PageType = {};

new MutationObserver(() => {
    let _continue = false;
    AlbumPageType.Types.forEach(type => {
        if (location.href.includes(type))
            _continue = true;
    })
    if(!_continue)
        return;

    PageType = AlbumPageType.Set();
    let _canBeRendered = PageType.checkComponents();
    if (_canBeRendered) 
        InitRender();
}).observe(document, { subtree: true, childList: true });

document.addEventListener("click", (e) => {
    if (e.target.className != "ytSpecTouchFeedbackShapeFill")
        return;

    upsertScoreElement(document.querySelector(".fto-biased-rating").children[0]);
})


function InitRender() {
    let _parent = document.querySelector(PageType.containerClass);
    if (_parent == null)
        return;
    if (document.querySelector(".fto-biased-rating"))
        return;

    _parent = _parent.parentNode;
    let _before = _parent.querySelector(PageType.beforeClass);
    let _element = document.createElement("a");
    _element.href = openAOTY();
    _element.target = "_blank";
    _element.className = "fto-biased-rating" + PageType.RateClass();

    let _element2 = document.createElement("div");
    upsertScoreElement(_element2);
    _element.append(_element2);

    _parent.insertBefore(_element, _before);
}
function upsertScoreElement(element) {
    let _score = getScore();
    element.innerText = _score + "/10";
    element.className = getScoreColor(_score);
}
function getScoreColor(score) {
    _result = "";
    switch (Math.floor(score)) {
        case 1:
            _result = "score-1";
            break;
        case 2:
            _result = "score-2";
            break;
        case 3:
            _result = "score-3";
            break;
        case 4:
            _result = "score-4";
            break;
        case 5:
            _result = "score-5";
            break;
        case 6:
            _result = "score-6";
            break;
        case 7:
            _result = "score-7";
            break;
        case 8:
            _result = "score-8";
            break;
        case 9:
            _result = "score-9";
            break;
        case 10:
            _result = "score-10";
            break;
    }
    return _result;
}
function getScore() {
    let _result = 0;

    let _htmlList = document.querySelector(PageType.trackListClass).querySelectorAll("ytmusic-responsive-list-item-renderer");

    let _count = _htmlList.length;

    for (let index = 0; index < _htmlList.length; index++) {
        let _score = _htmlList[index].querySelector("ytmusic-like-button-renderer");
        if (_score) {
            _score = [..._score.attributes].filter(_ => _.name == "like-status")[0].value;
            switch (_score.toUpperCase()) {
                case "LIKE":
                    _score = 1;
                    break;
                case "DISLIKE":
                    _score = 0
                    break;
                case "INDIFFERENT":
                    let _time = _htmlList[index].querySelector("yt-formatted-string.fixed-column[ellipsis-truncate-styling][ellipsis-truncate]").textContent.split(":");
                    let _titleEl = _htmlList[index].querySelector("yt-formatted-string.title");
                    let _title = (_titleEl?.getAttribute("title") ?? _titleEl?.textContent ?? "").toLowerCase();
                    if (_time[0] == "0" || _title.includes("interlude") || _title.includes("instrumental"))
                        _score = -1;
                    else
                        _score = 0.5;
                    break;
            }
            if (_score == -1)
                _count -= 1;
            else
                _result += _score;
        }
        else {
            _count -= 1;
        }
    }
    _result = _result / _count * 10;
    _result = _result % 1 != 0 ? (_result).toFixed(2) : _result;
    return _result;
}

function openAOTY() {
    let _query = "";
    let _realName = [];

    let _nameArray = document.querySelector(".strapline-text.style-scope.ytmusic-responsive-header-renderer.complex-string").children;
    for (let index = 0; index < _nameArray.length; index+=2) {
        _realName.push(_nameArray[index].textContent);
    }
    _realName.push(document.querySelector(".title.style-scope.ytmusic-responsive-header-renderer").textContent);

    _query = encodeURIComponent(_realName.join(" "));
    
    return `https://www.albumoftheyear.org/search/?q=${_query}`;
}