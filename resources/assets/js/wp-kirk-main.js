/**
 * Javascript sample.
 *
 * You can use this Javascript as start for your project.
 *
 */

/* global jQuery, wpKirkLanguages -- jQuery from WordPress, wpKirkLanguages from wp_localize_script() */

/**
 * @param {typeof jQuery} $ jQuery, passed in so the sample can use `$` safely.
 */
(function ($) {
  'use strict';

  function openAlert() {
    // An alert on purpose: the sample shows the translated greeting the PHP localized.
    // eslint-disable-next-line no-alert
    window.alert(wpKirkLanguages.greeting + ' ' + $().jquery);
  }

  openAlert();

  $('#open-alert').on('click', openAlert);
})(jQuery);
