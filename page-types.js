let AlbumPageType = {};
AlbumPageType.Types = ["playlist?list=", "music_library_privately_owned"];
AlbumPageType.Set = function () {
  switch (true) {
    case location.href.includes("playlist?list="):
      this.SetDefault();
      break;
    case location.href.includes("music_library_privately_owned"):
      this.SetPrivate();
      break;
  }
  return this;
};
AlbumPageType.RateClass = function () {
  switch (this.Type) {
    case 1:
      return " private-rating";
    default:
      return "";
  }
};
AlbumPageType.SetDefault = function () {
  this.Type = 0;
  this.containerClass =
    ".second-subtitle-container.style-scope.ytmusic-responsive-header-renderer";
  this.beforeClass =
    ".action-buttons.style-scope.ytmusic-responsive-header-renderer";
  this.trackListClass =
    '.description.scroller.scroller-on-hover.style-scope.ytmusic-two-column-browse-results-renderer[main-page-type="MUSIC_PAGE_TYPE_ALBUM"]';
  this.checkComponents = () => {
    let _container = document.querySelector(
      ".second-subtitle-container.style-scope.ytmusic-responsive-header-renderer",
    );
    if (!_container) return false;
    if (_container.offsetWidth == 0) return false;

    let _htmlList = document.querySelector(this.trackListClass);
    if (!_htmlList) return false;

    let _tracks = _htmlList.querySelectorAll(
      "ytmusic-responsive-list-item-renderer",
    );
    for (let index = 0; index < _tracks.length; index++) {
      const element = _tracks[index];
      if (!element.innerText.includes(":")) return false;
    }

    return true;
  };
};
AlbumPageType.SetPrivate = function () {
  this.Type = 1;
  this.checkComponents = () => {
    let _result = document.querySelector(
      ".ytSpecTouchFeedbackShapeHost.ytSpecTouchFeedbackShapeTouchResponseInverse",
    );
    if (!_result)
        return false;

    if (_result.offsetWidth == 0)
        return false;

    return true;
  };
  this.containerClass =
    ".second-subtitle.style-scope.ytmusic-detail-header-renderer";
  this.beforeClass =
    ".detail-page-menu.style-scope.ytmusic-detail-header-renderer";
  this.trackListClass = "ytmusic-section-list-renderer";
};
