let Loaded = false;
let LastAlbum = "";

new MutationObserver(() => {
    if (!location.href.includes('playlist?list=')) {
        Loaded = false;
        return;
    }
    if ((LastAlbum == location.search) && (Loaded))
        return;

    let _rendered = document.querySelector(".second-subtitle-container.style-scope.ytmusic-responsive-header-renderer");
    if (_rendered) {
        InitRender();
        Loaded = true;
        LastAlbum = location.search;
    }
}).observe(document, { subtree: true, childList: true });

document.addEventListener("click", (e) => {
    if (e.target.className != "ytSpecTouchFeedbackShapeFill")
        return;

    upsertScoreElement(document.querySelector(".fto-biased-rating").children[0]);
})


function InitRender() {
    let parent = document.getElementsByClassName("second-subtitle-container style-scope ytmusic-responsive-header-renderer");
    if (parent.length == 0)
        return;
    if(document.querySelector(".fto-biased-rating"))
        return;

    parent = parent[0].parentNode;
    let _before = parent.querySelector(".action-buttons.style-scope.ytmusic-responsive-header-renderer");
    let _element = document.createElement("div");
    _element.className = "fto-biased-rating";

    let _element2 = document.createElement("div");
    upsertScoreElement(_element2);
    _element.append(_element2);

    parent.insertBefore(_element, _before);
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

    let _htmlList = document.querySelector('.description.scroller.scroller-on-hover.style-scope.ytmusic-two-column-browse-results-renderer[main-page-type="MUSIC_PAGE_TYPE_ALBUM"]').querySelectorAll("ytmusic-responsive-list-item-renderer");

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
                    if (_time[0] == "0")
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
        else{
            _count -= 1;
        }
    }
    _result = _result / _count * 10;
    _result = _result % 1 != 0 ? (_result).toFixed(2) : _result;
    return _result;
}