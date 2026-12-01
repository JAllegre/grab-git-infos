chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  let issueId;
  let issueType = '';
  let issueTitle;

  // Get title dom node and determine if it is gitlab or github
  let titleSelector = document.querySelector('.gl-heading-1');
  if (titleSelector) {
    // Get issue title value (text)
    issueTitle = titleSelector?.innerText?.trim() || '';

    // Get issus id value (#123)
    let idSelector = document.querySelector('a[data-testid="work-item-drawer-ref-link"]'); // Get #id from gitlab's splitted view
    if (!idSelector) {
      idSelector = document.querySelectorAll('li:last-child[class="gl-breadcrumb-item gl-breadcrumb-item-sm"]'); // Get #id from gitlab

      const lastNode = idSelector[0];
      if (lastNode) {
        idSelector = lastNode?.childNodes?.[0];
      }
    }

    issueId = idSelector?.innerText?.replace('patv', '') || ''; // TODO : do it more generic

    // Get issue type from scoped label (Type::Xxx)
    // Prefer the sidebar labels widget, fallback to any label link in the page
    let labelNodes = document.querySelectorAll('[data-testid="work-item-labels"] .gl-label-link');
    if (!labelNodes.length) {
      labelNodes = document.querySelectorAll('.gl-label-link');
    }

    for (const node of labelNodes) {
      const labelGroup = node.querySelector('.gl-label-text')?.innerText?.trim()?.toLowerCase();

      if (labelGroup === 'type') {
        issueType = node.querySelector('.gl-label-text-scoped')?.innerText?.trim()?.toLowerCase() || '';
        if (issueType) {
          break;
        }
      }
    }
  } else {
    // Get issue title value (text)
    titleSelector = document.querySelector('[data-testid="issue-title"]');
    issueTitle = titleSelector?.innerText?.trim() || '';

    //  Get issus id value (#123)
    issueId = document.querySelector('[data-component="PH_Title"] span')?.innerText?.trim() || '';

    // Get issue type from label
    issueType =
      document
        .querySelector('div[class*="labelsListContainer"] a[class*="labelLink"] span[class*="Text-Text"]')
        ?.innerText?.trim()
        ?.toLowerCase() || '';
  }

  sendResponse({
    id: 'grab',
    data: {
      issueId,
      issueTitle,
      issueType
    }
  });
});
