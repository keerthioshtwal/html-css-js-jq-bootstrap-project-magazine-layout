$(document).ready(function () {
  // Category filter
  $('#categoryTabs a').click(function (e) {
    e.preventDefault();
    $('#categoryTabs a').removeClass('active');
    $(this).addClass('active');

    let category = $(this).data('category');

    if (category === 'all') {
      $('.article-card').show();
    } else {
      $('.article-card').hide();
      $('.article-card[data-category="' + category + '"]').show();
    }
  });

  // Show article details when clicking Read More
  $('.btn-primary, .btn-warning').click(function (e) {
    e.preventDefault();
    $('.article-detail').hide(); // hide all
    let target = $(this).attr('href');
    $(target).show(); // show selected
  });
});
