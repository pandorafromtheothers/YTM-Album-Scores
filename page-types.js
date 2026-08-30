let AlbumPageType = {};
AlbumPageType.Types = [
    "playlist?list=",
    "music_library_privately_owned"
]
AlbumPageType.Set = function() {
    switch (true) {
        case location.href.includes('playlist?list='):
            this.SetDefault();
            break;
        case location.href.includes('music_library_privately_owned'):
            this.SetPrivate();
            break;
    }
    return this;
}
AlbumPageType.RateClass = function(){
    switch (this.Type) {
        case 1:
            return " private-rating";
        default:
            return "";
    }
}
AlbumPageType.SetDefault = function(){
    this.Type = 0;
    this.loadedClass = ".second-subtitle-container.style-scope.ytmusic-responsive-header-renderer";
    this.containerClass = this.loadedClass;
    this.beforeClass = ".action-buttons.style-scope.ytmusic-responsive-header-renderer";
    this.trackListClass = '.description.scroller.scroller-on-hover.style-scope.ytmusic-two-column-browse-results-renderer[main-page-type="MUSIC_PAGE_TYPE_ALBUM"]';
}
AlbumPageType.SetPrivate = function(){
    this.Type = 1;
    this.loadedClass = ".ytSpecTouchFeedbackShapeHost.ytSpecTouchFeedbackShapeTouchResponseInverse";
    this.containerClass = ".second-subtitle.style-scope.ytmusic-detail-header-renderer";
    this.beforeClass = ".detail-page-menu.style-scope.ytmusic-detail-header-renderer";
    this.trackListClass = 'ytmusic-section-list-renderer';
}